// Entry ronde 2: salin app/ + screenshots/ ke direktori output, lalu tulis
// dossier.json memakai buildDossier dari vendor kit (file vendor wajib
// tidak diubah). Node 22+, stdlib saja. Di luar container grader,
// MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const shots = join(root, "screenshots");

mkdirSync(target, { recursive: true });
cpSync(join(root, "app"), join(target, "app"), { recursive: true });
mkdirSync(join(target, "screenshots"), { recursive: true });
if (existsSync(shots)) cpSync(shots, join(target, "screenshots"), { recursive: true });

// Batas scorer (reference/gate.json): hanya text_max_bytes membentuk byte;
// sisanya menolak entry yang scorer tolak (lebih dari 4 screenshot atau satu
// di atas 256 KiB; lebih dari 993 file/direktori di app/ atau 16 MiB file app/).
writeFileSync(
  join(target, "dossier.json"),
  buildDossier(target, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
