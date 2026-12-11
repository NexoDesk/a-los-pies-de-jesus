// Se ejecuta después de la compilación, nunca forma parte del código del navegador.
import { cp, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
const client = path.join(root, 'dist/client');
try { await access(path.join(client, 'index.html')); }
catch { throw new Error('Falta dist/client/index.html: activa el prerender de / antes de exportar a Netlify.'); }
// El runtime de Lovable conserva dist/client; Netlify recibe una copia estática en dist/.
await cp(client, path.join(root, 'dist'), { recursive: true });
const hiddenForm = await readFile(path.join(root, 'index.html'), 'utf8');
for (const file of ['dist/index.html', 'dist/client/index.html']) {
  let html = await readFile(path.join(root, file), 'utf8');
  html = html.replace('</body>', `${hiddenForm}\n</body>`);
  await writeFile(path.join(root, file), html);
  if (!html.includes('data-netlify="true"') || !html.includes('name="peticiones"')) throw new Error('No se encuentra el formulario estático peticiones.');
}
console.info('Netlify: formulario peticiones verificado en dist/index.html.');
