import { readdir, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, parse } from 'node:path';
import { execFileSync } from 'node:child_process';

const original = fileURLToPath(new URL('../assets/raw/', import.meta.url));
const destino = fileURLToPath(new URL('../assets/img/', import.meta.url));
await mkdir(destino, { recursive: true });
const archivos = (await readdir(original)).filter(nombre => /\.(jpe?g|png|tiff?|webp)$/i.test(nombre));
if (!archivos.length) throw new Error('Añade las fotografías originales a assets/raw.');
for (const archivo of archivos) {
  for (const [variante, ancho, calidad] of [['mobile', 400, 78], ['desktop', 1000, 84]]) {
    const salida = join(destino, parse(archivo).name + '-' + variante + '.webp');
    execFileSync('magick', [join(original, archivo), '-auto-orient', '-colorspace', 'sRGB',
      '-resize', ancho + 'x>', '-strip', '-quality', String(calidad), salida], { stdio: 'inherit' });
    console.log(salida);
  }
}
