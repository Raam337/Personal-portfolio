import "server-only";
import { cache } from "react";
import { defaultLocale, type Locale } from "../i18n/locales";
import { loadContent } from "./load";

const getContent = cache(() => {
  const content = loadContent();
  if (content.errors.length) {
    throw new Error(`Content problems:\n${content.errors.map((error) => `- ${error}`).join("\n")}`);
  }
  return content;
});

/** Projects in display order. Falls back to English where a translation is missing. */
export function getProjects(locale: Locale) {
  return getContent().projects.map(({ text, ...project }) => ({
    ...project,
    ...(text[locale] ?? text[defaultLocale]!),
  }));
}

export function getSkills() {
  return getContent().skills;
}

/** Loads a project image with its size, so the page does not jump while it loads. */
export async function getProjectImage(slug: string, file: string) {
  const name = file.replace(/\.webp$/, "");
  return (await import(`../../../content/projects/${slug}/${name}.webp`)).default;
}
