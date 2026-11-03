#!/usr/bin/env node
/**
 * Envía las URLs del sitemap a IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * Uso:
 *   npm run indexnow
 *
 * IndexNow no requiere cuenta: la autenticación es el archivo de clave
 * servido en la raíz del sitio. Google NO usa IndexNow; para Google hay que
 * verificar el sitio en Search Console y pedir la indexación a mano.
 *
 * Lee las URLs directamente de public/sitemap.xml para no mantener una lista
 * duplicada: si una página entra al sitemap, entra al envío.
 */

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');

// La clave debe coincidir con el nombre del archivo servido en la raíz
// (public/<clave>.txt) y con su contenido.
const CLAVE = '696a22a9ebbb99fc274acb90a77ff8b3';
const HOST = 'compartiendo-arte.compartiendoarte.workers.dev';

const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function leerUrls() {
  const xml = await readFile(join(RAIZ, 'public/sitemap.xml'), 'utf8');
  const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);

  const ajenas = urls.filter((u) => new URL(u).host !== HOST);
  if (ajenas.length > 0) {
    throw new Error(
      `El sitemap contiene URLs de otro host y IndexNow las rechazaría: ${ajenas.join(', ')}`
    );
  }

  if (urls.length === 0) {
    throw new Error('El sitemap no tiene ninguna URL para enviar.');
  }

  return urls;
}

async function main() {
  const urlList = await leerUrls();
  const cuerpo = {
    host: HOST,
    key: CLAVE,
    keyLocation: `https://${HOST}/${CLAVE}.txt`,
    urlList,
  };

  console.log(`Enviando ${urlList.length} URL(s) a IndexNow...`);
  urlList.forEach((u) => console.log(`  - ${u}`));

  const respuesta = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(cuerpo),
  });

  const texto = (await respuesta.text()).trim();
  console.log(`HTTP ${respuesta.status} ${respuesta.statusText}`);
  if (texto) console.log(texto);

  if (respuesta.status === 200 || respuesta.status === 202) {
    console.log('Aceptado. Bing/Yandex revisan el archivo de clave y rastrean en horas o días.');
    return;
  }

  // 403 = archivo de clave inaccesible o contenido distinto.
  // 422 = URLs fuera del host o clave inválida.
  console.error('Rechazado. Revisá que el archivo de clave se sirva en la raíz.');
  process.exitCode = 1;
}

main().catch((error) => {
  console.error('Error:', error.message);
  process.exitCode = 1;
});
