import assert from "node:assert/strict";
import { test } from "node:test";
import { switchLocale } from "./locales";

test("switchLocale replaces or adds the language", () => {
  const cases = {
    "": "/lv",
    "/": "/lv",
    "/en": "/lv",
    "/en/": "/lv",
    "/en/projects": "/lv/projects",
    "/projects": "/lv/projects",
    "/english": "/lv/english",
  };
  for (const [from, to] of Object.entries(cases)) assert.equal(switchLocale(from, "lv"), to, `from "${from}"`);
});
