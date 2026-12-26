// Check the skill's front matter, flow headings and vendor names.
// These tests do not check the behaviour rules in the text.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const skill = readFileSync(new URL("../skills/project-management/SKILL.md", import.meta.url), "utf8");
const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(skill)?.[1] ?? "";

function field(name) {
  const line = frontMatter.split(/\r?\n/).find((line) => line.startsWith(name + ":"));
  return line?.slice(name.length + 1).trim().replace(/^(["'])(.*)\1$/, "$2").trim() ?? "";
}

test("the skill starts with a name and a non-empty description in front matter", () => {
  assert.ok(field("name"));
  assert.ok(field("description"));
});

test("the skill name is project-management", () => {
  assert.equal(field("name"), "project-management");
});

test("each heading named by the Project Manager flow occurs exactly once", () => {
  const lines = skill.split(/\r?\n/).map((line) => line.trimEnd());
  for (const heading of ["## Check before you start", "### CHECK", "### WORKSPACE", "### READ PROJECT", "### TICK"]) {
    assert.equal(lines.filter((line) => line === heading).length, 1, heading);
  }
});

test("the skill names no project-tool vendor", () => {
  assert.doesNotMatch(skill, /\bplane\b|\bplane_/i);
});
