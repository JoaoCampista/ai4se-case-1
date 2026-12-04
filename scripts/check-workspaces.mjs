// Conferência dos workspaces (DS-06 R1, DS-07 R1 e R3). Roda dentro de `npm run lint`.
// Falha fechada: workspace ilegível, sem nome certo, sem script ou com teste fora do lugar é acusado.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const problems = [];
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    if (name === 'node_modules' || name === 'dist') return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

for (const group of ['packages', 'apps']) {
  for (const folder of readdirSync(group)) {
    const dir = join(group, folder);
    if (!statSync(dir).isDirectory()) continue;
    let manifest;
    try {
      manifest = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
    } catch (error) {
      problems.push(`${dir}: package.json ilegível (${error.message})`);
      continue;
    }
    if (manifest.name !== `@case/${folder}`) {
      problems.push(`${dir}: o pacote se chama ${manifest.name}; o esperado é @case/${folder} (DS-07 R1)`);
    }
    for (const script of ['typecheck', 'test']) {
      if (!manifest.scripts?.[script]) problems.push(`${dir}: falta o script ${script} (DS-06 R1)`);
    }
    const allowed = group === 'apps' && folder === 'web' ? join(dir, 'src') : join(dir, 'test');
    for (const file of walk(dir)) {
      const isTest = /\.(test|spec)\.[cm]?[jt]sx?$/.test(file);
      if (isTest && (!file.startsWith(allowed + '/') || !/\.test\.tsx?$/.test(file))) {
        problems.push(`${file}: teste fora de ${allowed}/ ou sem o sufixo .test.ts(x) (DS-07 R3)`);
      }
    }
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('workspaces: OK');
