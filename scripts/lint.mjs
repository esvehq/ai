#!/usr/bin/env node
// Checks every skill and command file. No dependencies.
//
//   node scripts/lint.mjs
//
// Skills: frontmatter holds only name and description, the name matches the
// folder, the description is a plain one line value, and every file the skill
// links to under references/ exists.

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILL_DIRS = ["skills", "providers/claude/plugin/skills"];
const COMMAND_DIRS = ["providers/claude/plugin/commands"];
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const problems = [];
const fail = (file, message) => problems.push(`${file}: ${message}`);

function frontmatter(file, text) {
  if (!text.startsWith("---\n")) return fail(file, "no frontmatter"), null;
  const end = text.indexOf("\n---\n", 4);
  if (end === -1) return fail(file, "frontmatter is not closed"), null;
  const fields = new Map();
  for (const line of text.slice(4, end).split("\n")) {
    const m = /^([A-Za-z-]+): (.+)$/.exec(line);
    if (!m) {
      fail(file, `frontmatter line is not "key: value" on one line: ${line.slice(0, 60)}`);
      continue;
    }
    const value = m[2];
    // A plain YAML value breaks on ": " or " #", and on these first characters.
    if (/: | #/.test(value) || /^[\s"'>|\[\]{}&*!%@`#,?-]/.test(value) || /\s$/.test(value)) {
      fail(file, `${m[1]} is not a safe plain YAML value`);
    }
    fields.set(m[1], value);
  }
  return { fields, body: text.slice(end + 5) };
}

async function lintSkills(dir) {
  const base = path.join(ROOT, dir);
  let count = 0;
  for (const entry of await fs.readdir(base, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    count += 1;
    const rel = `${dir}/${entry.name}/SKILL.md`;
    let text;
    try {
      text = await fs.readFile(path.join(ROOT, rel), "utf8");
    } catch {
      fail(rel, "missing");
      continue;
    }
    const fm = frontmatter(rel, text);
    if (!fm) continue;
    const keys = [...fm.fields.keys()].sort().join(",");
    if (keys !== "description,name") fail(rel, `frontmatter keys must be name and description, found ${keys}`);
    const name = fm.fields.get("name") ?? "";
    if (name !== entry.name) fail(rel, `name "${name}" does not match the folder`);
    if (!NAME.test(name) || name.length > 64) fail(rel, "name must be lowercase letters, digits and hyphens, 64 at most");
    const description = fm.fields.get("description") ?? "";
    if (description.length > 1024) fail(rel, `description is ${description.length} characters, 1024 at most`);
    if (description.length < 40) fail(rel, "description is too short to trigger well");
    if (fm.body.includes("../")) fail(rel, "links outside the skill folder");
    const skillDir = path.join(base, entry.name);
    const texts = [text];
    const refDir = path.join(skillDir, "references");
    const refs = await fs.readdir(refDir).catch(() => []);
    for (const ref of refs) texts.push(await fs.readFile(path.join(refDir, ref), "utf8"));
    for (const t of texts) {
      for (const m of t.matchAll(/references\/([A-Za-z0-9._-]+\.md)/g)) {
        if (!refs.includes(m[1])) fail(rel, `links to references/${m[1]}, which does not exist`);
      }
    }
  }
  return count;
}

async function lintCommands(dir) {
  const base = path.join(ROOT, dir);
  let count = 0;
  for (const name of await fs.readdir(base)) {
    if (!name.endsWith(".md")) continue;
    count += 1;
    const rel = `${dir}/${name}`;
    const fm = frontmatter(rel, await fs.readFile(path.join(base, name), "utf8"));
    if (fm && !fm.fields.has("description")) fail(rel, "no description");
  }
  return count;
}

let skills = 0;
let commands = 0;
for (const dir of SKILL_DIRS) skills += await lintSkills(dir);
for (const dir of COMMAND_DIRS) commands += await lintCommands(dir);

if (problems.length) {
  console.error(problems.map((p) => "  " + p).join("\n"));
  console.error(`${problems.length} problem(s).`);
  process.exit(1);
}
console.log(`OK: ${skills} skill folders and ${commands} commands checked.`);
