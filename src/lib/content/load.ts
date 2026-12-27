import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { z } from "zod";
import { defaultLocale, locales } from "../i18n/locales";
import {
  projectSchema,
  projectTextSchema,
  skillsSchema,
  type Project,
  type Skill,
} from "./schema";

export type Content = {
  projects: Project[];
  skills: Skill[];
  /** Problems that must be fixed before the site can be built. */
  errors: string[];
  /** Translations that are still missing. */
  missing: string[];
};

/** Reads and checks everything in `content/`, collecting all problems at once. */
export function loadContent(root = process.cwd()): Content {
  const errors: string[] = [];
  const missing: string[] = [];

  function read<T>(file: string, schema: z.ZodType<T>, parse: (raw: string) => unknown): T | undefined {
    const full = path.join(root, file);
    if (!existsSync(full)) {
      errors.push(`${file}: file is missing`);
      return;
    }
    let value: unknown;
    try {
      value = parse(readFileSync(full, "utf8"));
    } catch (error) {
      errors.push(`${file}: cannot be read (${(error as Error).message.split("\n")[0]})`);
      return;
    }
    const result = schema.safeParse(value);
    if (result.success) return result.data;
    for (const issue of result.error.issues) {
      errors.push(`${file}: ${issue.path.length ? `"${issue.path.join(".")}" ` : ""}${issue.message}`);
    }
  }

  const skills = read("content/skills.json", skillsSchema, JSON.parse) ?? [];
  for (const { name, icon } of skills) {
    if (!existsSync(path.join(root, "public/skills", icon))) {
      errors.push(`content/skills.json: icon for ${name} not found at public/skills/${icon}`);
    }
  }
  const skillNames = new Set(skills.map((skill) => skill.name));

  const projects: Project[] = [];
  const projectsDir = path.join(root, "content/projects");
  const slugs = existsSync(projectsDir)
    ? readdirSync(projectsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory())
    : [];
  if (!slugs.length) errors.push("content/projects: no projects found");

  for (const { name: slug } of slugs) {
    const dir = `content/projects/${slug}`;
    if (!/^[a-z0-9-]+$/.test(slug)) errors.push(`${dir}: folder name may only use a-z, 0-9 and -`);
    const data = read(`${dir}/project.json`, projectSchema, JSON.parse);
    const text: Project["text"] = {};

    for (const locale of locales) {
      const file = `${dir}/${locale}.md`;
      if (locale !== defaultLocale && !existsSync(path.join(root, file))) {
        missing.push(file);
        continue;
      }
      let body = "";
      const fields = read(file, projectTextSchema, (raw) => {
        // Passing options turns off gray-matter's cache, which hides repeated errors.
        const parsed = matter(raw, {});
        body = parsed.content.trim();
        return parsed.data;
      });
      if (!fields) continue;
      if (!body) errors.push(`${file}: the description is empty`);
      text[locale] = { ...fields, body };
    }

    if (!data) continue;
    for (const image of [data.cover, ...data.images]) {
      if (!existsSync(path.join(root, dir, image))) errors.push(`${dir}/project.json: ${image} not found in the folder`);
    }
    for (const skill of data.skills) {
      if (!skillNames.has(skill)) errors.push(`${dir}/project.json: skill "${skill}" is not in content/skills.json`);
    }
    const sameOrder = projects.find((project) => project.order === data.order);
    if (sameOrder) errors.push(`${dir}/project.json: order ${data.order} is already used by ${sameOrder.slug}`);
    projects.push({ slug, ...data, text });
  }

  projects.sort((a, b) => a.order - b.order);
  return { projects, skills, errors, missing };
}
