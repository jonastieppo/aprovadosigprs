// Gera public/og-image.png, public/apple-touch-icon.png e public/dossie.pdf (placeholder)
// a partir dos HTMLs desta pasta, usando o Chrome ou Edge instalado (modo headless).
// Uso: npm run gerar:arquivos   (ou: node scripts/gerar-arquivos.mjs og|icone|dossie)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(raiz, 'public');

const candidatos = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = candidatos.find((c) => existsSync(c));
if (!chrome) {
  console.error('Chrome/Edge não encontrado. Defina CHROME_PATH.');
  process.exit(1);
}

const perfil = mkdtempSync(join(tmpdir(), 'chrome-gerar-'));
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${perfil}`, '--virtual-time-budget=8000'];
const url = (arquivo) => pathToFileURL(join(raiz, 'scripts', arquivo)).href;

const tarefas = {
  og: () => [...base, '--window-size=1200,630', '--force-device-scale-factor=1', `--screenshot=${join(pub, 'og-image.png')}`, url('og-image.html')],
  icone: () => [...base, '--window-size=180,180', '--force-device-scale-factor=1', `--screenshot=${join(pub, 'apple-touch-icon.png')}`, url('icone.html')],
  dossie: () => [...base, '--no-pdf-header-footer', `--print-to-pdf=${join(pub, 'dossie.pdf')}`, url('dossie-placeholder.html')],
};

const escolhidas = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(tarefas);
try {
  for (const nome of escolhidas) {
    if (!tarefas[nome]) throw new Error(`Tarefa desconhecida: ${nome}`);
    execFileSync(chrome, tarefas[nome](), { stdio: 'ignore' });
    console.log(`ok: ${nome}`);
  }
} finally {
  rmSync(perfil, { recursive: true, force: true });
}
