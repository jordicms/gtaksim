// Deja la muestra en web/, junto a lo que ha dejado `npm run build`.
//   npm run build && node ejemplos/compila.mjs && node scripts/serve.mjs
// y abrir http://127.0.0.1:5198/ejemplo.html, con ?modo=niebla para la otra.
import {build} from 'esbuild'
import {copyFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {sinListas} from '../scripts/listas.mjs'

process.chdir(fileURLToPath(new URL('..',import.meta.url)))
await build({plugins:[sinListas],entryPoints:['ejemplos/ciudad.js'],bundle:true,minify:true,format:'esm',target:'es2022',legalComments:'inline',outfile:'web/ejemplo.js'})
await copyFile('ejemplos/ciudad.html','web/ejemplo.html')
console.log('web/ejemplo.html')
