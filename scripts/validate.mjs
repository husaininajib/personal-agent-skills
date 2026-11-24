import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog } from './catalog.mjs';
const root = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
try { const skills = await catalog(root); console.log(`Validated ${skills.length} skills: unique names, registered prefixes, and required frontmatter.`); }
catch (err) { console.error(err.message); process.exitCode = 1; }
