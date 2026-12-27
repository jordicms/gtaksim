// Las tres imágenes que el móvil reduce al abrirlas, ya a su tamaño. Hay que repetirlo
// si cambian las grandes: node scripts/imagenes-movil.mjs (necesita cwebp).
import {execFileSync} from 'node:child_process'
import {statSync} from 'node:fs'
import {chicas} from './imagenes.mjs'
for(const [nombre,[ancho,alto]] of Object.entries(chicas)){
 const de=`assets/${nombre}.webp`,a=`assets/${nombre}-movil.webp`
 execFileSync('cwebp',['-quiet','-q','88','-alpha_q','90','-m','6','-resize',ancho,alto,'-o',a,'--',de])
 console.log(nombre,statSync(de).size,'→',statSync(a).size)
}
