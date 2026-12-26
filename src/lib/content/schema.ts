import { z } from "zod";

export const locales = ["en", "lv"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const imageFile = z.string().regex(/^[a-z0-9-]+\.webp$/, "must be a .webp file name, such as cover.webp");
const webLink = z.url({ protocol: /^https$/, error: "must be a full https:// link" });

export const projectSchema = z.strictObject({
  order: z.int(),
  skills: z.array(z.string()).min(1),
  links: z.strictObject({ github: webLink.optional(), website: webLink.optional() }),
  cover: imageFile,
  images: z.array(imageFile),
});

export const projectTextSchema = z.strictObject({
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
});

export const skillsSchema = z.array(
  z.strictObject({
    name: z.string().trim().min(1),
    group: z.enum(["front", "back", "tools", "extra"]),
    priority: z.int().optional(),
    icon: z.string(),
  }),
);

export type Skill = z.infer<typeof skillsSchema>[number];
export type ProjectText = z.infer<typeof projectTextSchema> & { body: string };
export type Project = z.infer<typeof projectSchema> & {
  slug: string;
  text: Partial<Record<Locale, ProjectText>>;
};
