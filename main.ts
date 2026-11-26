import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repo = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
mkdirSync(output, { recursive: true });
rmSync(join(output, 'game'), { recursive: true, force: true });
rmSync(join(output, 'screenshots'), { recursive: true, force: true });
cpSync(join(repo, 'game'), join(output, 'game'), { recursive: true });
mkdirSync(join(output, 'screenshots'), { recursive: true });
if (existsSync(join(repo, 'screenshots'))) cpSync(join(repo, 'screenshots'), join(output, 'screenshots'), { recursive: true });

// The output's files are readable to the grader; directory modes are left to the runtime.
function makeFilesReadable(directory: string): void {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) makeFilesReadable(path);
    else if (entry.isFile()) {
      try { chmodSync(path, 0o644); } catch { /* Some mounted grader filesystems do not expose chmod. */ }
    }
  }
}
makeFilesReadable(join(output, 'game'));
makeFilesReadable(join(output, 'screenshots'));
writeFileSync(join(output, 'dossier.json'), buildDossier(output, dossierCaps));
try { chmodSync(join(output, 'dossier.json'), 0o644); } catch { /* Keep working on mounted grader filesystems. */ }
