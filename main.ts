// Dompet Keluarga — program penyerahan entry (Node 22+, pustaka standar saja).
//
// Tugasnya sederhana dan harus deterministik: salin app/ dan screenshots/
// dari samping berkas ini ke direktori keluaran, lalu tulis dossier.json
// memakai buildDossier dari vendor/makefun-frontend.ts (salinan kit, tanpa
// diubah). Di luar wadah grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Dua kali jalan harus menghasilkan byte yang sama: salinan berkas
// mengikuti urutan yang sama dan dossier dihitung dari isi yang sama.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function checkSource(name: string): void {
  const dir = join(here, name);
  if (!existsSync(dir) || !statSync(dir).isDirectory()) fail(`direktori ${name}/ tidak ditemukan di samping main.ts`);
  if (readdirSync(dir).length === 0) fail(`direktori ${name}/ kosong`);
}

checkSource('app');
checkSource('screenshots');

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

// Batas-batas yang sama dengan yang dipakai penilai gerbang: paling banyak
// 4 screenshot @ 256 KiB, app/ paling banyak 993 berkas dan 16 MiB, dan
// teks dossier paling banyak 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
const dossierPath = join(outDir, 'dossier.json');
writeFileSync(dossierPath, dossier);

// Pastikan dossier benar-benar tertulis sebelum mengaku selesai: kalau
// tulisannya gagal diam-diam, entry akan ditolak gerbang tanpa jejak.
const written = statSync(dossierPath).size;
if (written === 0) fail('dossier.json tertulis kosong');
console.log(`Dompet Keluarga diserahkan ke ${outDir} (dossier.json ${written} byte)`);
