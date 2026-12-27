import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { loadContent } from "./load";

/** Loads a copy of the real content after `change` has broken something in it. */
function loadChanged(change: (root: string) => void) {
  const root = mkdtempSync(path.join(tmpdir(), "content-"));
  try {
    for (const dir of ["content", "public/skills"]) cpSync(dir, path.join(root, dir), { recursive: true });
    change(root);
    return loadContent(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function editJson(file: string, change: (value: ReturnType<typeof JSON.parse>) => void) {
  const value = JSON.parse(readFileSync(file, "utf8"));
  change(value);
  writeFileSync(file, JSON.stringify(value));
}

const project = "content/projects/x-plore";

test("the real content has no errors", () => {
  assert.deepEqual(loadChanged(() => {}).errors, []);
});

test("a missing translation is reported, but is not an error", () => {
  const { errors, missing } = loadChanged((root) => rmSync(path.join(root, project, "lv.md")));
  assert.deepEqual(errors, []);
  assert.deepEqual(missing, [`${project}/lv.md`]);
});

const mistakes: [name: string, change: (root: string) => void, error: RegExp][] = [
  ["missing image", (root) => rmSync(path.join(root, project, "cover.webp")), /cover\.webp not found/],
  ["missing English text", (root) => rmSync(path.join(root, project, "en.md")), /en\.md: file is missing/],
  ["empty description", (root) => writeFileSync(path.join(root, project, "en.md"), "---\ntitle: A\nsummary: B\n---\n"), /description is empty/],
  ["unknown skill", (root) => editJson(path.join(root, project, "project.json"), (data) => data.skills.push("Nope")), /skill "Nope" is not in/],
  ["repeated order", (root) => editJson(path.join(root, project, "project.json"), (data) => (data.order = 1)), /order 1 is already used by machinarius/],
  ["bad folder name", (root) => renameSync(path.join(root, project), path.join(root, "content/projects/X Plore")), /folder name may only use/],
  ["no projects", (root) => rmSync(path.join(root, "content/projects"), { recursive: true }), /no projects found/],
  ["empty icon", (root) => editJson(path.join(root, "content/skills.json"), (skills) => (skills[0].icon = "")), /icon" must be/],
  ["missing icon", (root) => rmSync(path.join(root, "public/skills/react.webp")), /icon for React not found/],
];

for (const [name, change, error] of mistakes) {
  test(`reports: ${name}`, () => {
    assert.match(loadChanged(change).errors.join("\n"), error);
  });
}
