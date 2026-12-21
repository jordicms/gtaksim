// node docs/fidelidad/parcelas/b4/vistas-este/tabla.mjs 43 → fuentes-43.md
import {writeFileSync} from 'node:fs'
import {fuentes,catastro,calle} from './fuentes.mjs'
const n=process.argv[2],casilla={43:'B4.3 · −3,0',44:'B4.4 · −2,0'}[n]
const filas=Object.entries(fuentes).filter(([k])=>k.startsWith(n)).map(([k,[cp,titulo,ref,tomas,nota]])=>
 `| ${k} | ${cp} | ${titulo} | ${[...tomas.map(([a,o,h,f],i)=>`[calle ${i+1} · ${f}](${calle(a,o,h)})`),...(ref?[`[Catastro](${catastro(ref)})`]:[])].join('<br>')} | ${nota} |`)
writeFileSync(new URL(`../fuentes-${n}.md`,import.meta.url),`# Fuentes de ${casilla}

[Ficha](b${n}.md) · [Datos de las vistas](vistas-este.js)

Los códigos son los que llevan las filas de \`src/parcelasB4/este/\`. Las tomas de calle se abren en la posición que dio el visor, con un error de alrededor de un metro. Llevan el mes que mostraba al consultarlas en diciembre de 2026. Las fotografías del Catastro no indican fecha en sus metadatos. Las plantas y las medianeras salen del Catastro INSPIRE y las cubiertas se han contrastado con la ortofoto PNOA del IGN, CC BY 4.0 scne.es. Ninguna fotografía se ha incorporado al juego.

| Código | CP | Lugar | Referencias | Qué se ha leído |
|---|---:|---|---|---|
${filas.join('\n')}
`)
console.log(filas.length+' fuentes')
