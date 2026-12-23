// node scripts/parcelas-e-norte/lienzos.mjs 5267 5266 …
// Los paños de cada volumen, con su largo, hacia dónde miran y su primer lado.
import plano from '../../src/parcelasE/norte/plano.js'
import {leer,lienzos} from '../../src/parcelasC/casco/fachada.js'
const lotes=leer(plano),rumbo=m=>'N NE E SE S SO O NO'.split(' ')[Math.round(m/45)%8]
for(const cp of process.argv.slice(2).map(Number)){
 console.log('CP',cp)
 for(const v of lotes.get(cp)){
   const c=v.ring.reduce((s,p)=>[s[0]+p[0]/v.ring.length,s[1]+p[1]/v.ring.length],[0,0]).map(Math.round)
   console.log(' ',v.bu,v.levels+'p',Math.round(v.area)+'m2',c.join('/'),
     lienzos(v).filter(r=>r.c!=='m'&&r.length>.9).map(r=>`${r.c}${r.from||''}${r.length.toFixed(1)}${rumbo(r.mira)}/${r.edges[0]}`).join(' '))
 }
}
