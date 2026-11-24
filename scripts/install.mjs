import { readdir, lstat, cp, mkdir, readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
function option(name, fallback) { const i = args.indexOf(name); if (i < 0) return fallback; if (!args[i + 1] || args[i + 1].startsWith('--')) throw Error(`${name} requires a value`); return args[i + 1]; }
const platform = option('--platform', 'codex');
if (!['codex', 'claude'].includes(platform)) throw Error('Use --platform codex or claude');
const defaultTarget = platform === 'codex' ? path.join(homedir(), '.agents', 'skills') : path.join(homedir(), '.claude', 'skills');
const target = path.resolve(option('--target', defaultTarget));
const skillsRoot = path.join(root, 'skills');
const available = (await readdir(skillsRoot, { withFileTypes: true })).filter(x => x.isDirectory()).map(x => x.name).sort();
const selection = option('--skills', 'all');
const names = selection === 'all' ? available : selection.split(',');
if (!names.length || names.some(n => !available.includes(n))) throw Error(`Unknown skill. Available: ${available.join(', ')}`);
if (new Set(names).size !== names.length) throw Error('Duplicate skill selection');
const apply = args.includes('--apply');
for (const n of names) {
  const source = path.join(skillsRoot, n), dest = path.join(target, n);
  await readFile(path.join(source, 'SKILL.md'));
  let exists = false; try { await lstat(dest); exists = true; } catch (e) { if (e.code !== 'ENOENT') throw e; }
  console.log(`${exists ? 'CONFLICT' : apply ? 'INSTALL' : 'WOULD INSTALL'} ${n} -> ${dest}`);
  if (exists) { process.exitCode = 1; continue; }
  if (apply) { await mkdir(target, { recursive: true }); await cp(source, dest, { recursive: true, errorOnExist: true, force: false }); }
}
if (!apply) console.log('Dry run. Add --apply to install missing skills; existing paths are never overwritten.');
