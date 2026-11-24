import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const validName = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Prefix means the first hyphen-separated component, e.g. tutor in tutor-quiz.
export async function catalog(root) {
  const skillsRoot = path.join(root, 'skills');
  const prefixes = JSON.parse(await readFile(path.join(root, 'skill-prefixes.json'), 'utf8'));
  const categories = await readdir(skillsRoot, { withFileTypes: true });
  const found = new Map();
  for (const category of categories) {
    if (!category.isDirectory() || !validName.test(category.name)) throw Error(`Invalid category: ${category.name}`);
    const entries = await readdir(path.join(skillsRoot, category.name), { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory() || !validName.test(entry.name) || entry.name.length > 64) throw Error(`Invalid skill directory: ${category.name}/${entry.name}`);
      const prefix = entry.name.split('-')[0];
      if (prefixes[prefix] !== category.name) throw Error(`Prefix ${prefix} for ${entry.name} belongs to ${prefixes[prefix] ?? 'no category'}, not ${category.name}`);
      if (found.has(entry.name)) throw Error(`Duplicate skill name: ${entry.name}`);
      const dir = path.join(skillsRoot, category.name, entry.name);
      const content = await readFile(path.join(dir, 'SKILL.md'), 'utf8');
      const front = content.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
      if (!front) throw Error(`Missing frontmatter: ${entry.name}`);
      const name = front.match(/^name:\s*([^\r\n]+)\s*$/m)?.[1].trim().replace(/^['"]|['"]$/g, '');
      if (name !== entry.name) throw Error(`Name does not match directory: ${entry.name}`);
      if (!/^description:\s*\S+/m.test(front)) throw Error(`Missing description: ${entry.name}`);
      found.set(entry.name, { name: entry.name, category: category.name, dir });
    }
  }
  for (const [prefix, category] of Object.entries(prefixes)) {
    if (!validName.test(prefix) || prefix.includes('-') || !validName.test(category)) throw Error(`Invalid prefix registration: ${prefix}`);
    if (!categories.some(x => x.isDirectory() && x.name === category)) throw Error(`Missing category ${category} for prefix ${prefix}`);
  }
  return [...found.values()].sort((a, b) => a.name.localeCompare(b.name));
}
