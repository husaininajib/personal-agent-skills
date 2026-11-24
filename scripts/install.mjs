import { lstat, cp, mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog } from './catalog.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
function option(name, fallback) { const i = args.indexOf(name); if (i < 0) return fallback; if (!args[i + 1] || args[i + 1].startsWith('--')) throw Error(`${name} requires a value`); return args[i + 1]; }
const platform = option('--platform', 'codex');
if (!['codex', 'claude', 'both'].includes(platform)) throw Error('Use --platform codex, claude or both');
const defaults = { codex: path.join(homedir(), '.agents', 'skills'), claude: path.join(homedir(), '.claude', 'skills') };
const custom = option('--target', undefined);
if (custom && platform === 'both') throw Error('--target cannot be combined with --platform both');
const targets = custom ? [path.resolve(custom)] : platform === 'both' ? [defaults.codex, defaults.claude] : [defaults[platform]];
const skills = await catalog(root);
const selection = option('--skills', 'all');
const names = selection === 'all' ? skills.map(s => s.name) : selection.split(',');
if (!names.length || names.some(n => !skills.some(s => s.name === n))) throw Error(`Unknown skill. Available: ${skills.map(s => s.name).join(', ')}`);
if (new Set(names).size !== names.length) throw Error('Duplicate skill selection');
const apply = args.includes('--apply');
for (const target of targets) for (const n of names) {
  const source = skills.find(s => s.name === n).dir, dest = path.join(target, n);
  let exists = false; try { await lstat(dest); exists = true; } catch (e) { if (e.code !== 'ENOENT') throw e; }
  console.log(`${exists ? 'CONFLICT' : apply ? 'INSTALL' : 'WOULD INSTALL'} ${n} -> ${dest}`);
  if (exists) { process.exitCode = 1; continue; }
  if (apply) { await mkdir(target, { recursive: true }); await cp(source, dest, { recursive: true, errorOnExist: true, force: false }); }
}
if (!apply) console.log('Dry run. Add --apply to install missing skills; existing paths are never overwritten.');
