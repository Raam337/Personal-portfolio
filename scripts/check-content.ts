import { loadContent } from "../src/lib/content/load";

// `--strict` also fails on missing translations. `npm run build` uses it.
const strict = process.argv.includes("--strict");
const { projects, skills, errors, missing } = loadContent();

for (const error of errors) console.error(`ERROR    ${error}`);
for (const file of missing) console.warn(`MISSING  ${file} (English is shown instead)`);
console.log(`${projects.length} projects, ${skills.length} skills, ${errors.length} errors, ${missing.length} missing translations`);

if (errors.length || (strict && missing.length)) process.exitCode = 1;
