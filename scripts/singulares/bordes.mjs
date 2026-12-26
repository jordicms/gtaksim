// Murete general del mapa que coincide con una valla vista de Ferrandis Salvador. Escribe
// src/singulares/cortesFerrandis.js, con la parte de cada borde que hay que retirar.
//   node scripts/singulares/bordes.mjs
import {writeFileSync} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
const P=survey(data).terrers,vistas=P.fences.filter(f=>f.vista),filas=[]
data.borders.forEach(([,p],i)=>{
 for(let j=1;j<p.length;j++){
   const [a,b]=[p[j-1],p[j]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.4)continue
   const u=[(b[0]-a[0])/l,(b[1]-a[1])/l]
   let lo=1,hi=0
   for(const f of vistas){
     const [q,r]=[P.at(f.a,f.d),P.at(f.b,f.d)],m=[(q[0]+r[0])/2-a[0],(q[1]+r[1])/2-a[1]]
     if(Math.abs(m[0])>40||Math.abs(m[1])>40||Math.abs(m[0]*u[1]-m[1]*u[0])>.75)continue
     const n=[r[0]-q[0],r[1]-q[1]];if(Math.abs(n[0]*u[0]+n[1]*u[1])/Math.hypot(...n)<.97)continue
     const s=[q,r].map(v=>((v[0]-a[0])*u[0]+(v[1]-a[1])*u[1])/l).sort((x,y)=>x-y)
     if(s[1]<=0||s[0]>=1)continue
     lo=Math.min(lo,Math.max(0,s[0]));hi=Math.max(hi,Math.min(1,s[1]))
   }
   if(hi-lo>.05)filas.push(` ['b',${i},${j-1},'${a}/${b}',${+lo.toFixed(3)},${+hi.toFixed(3)},'Ferrandis']`)
 }
})
writeFileSync(new URL('../../src/singulares/cortesFerrandis.js',import.meta.url),'// Generado por scripts/singulares/bordes.mjs. No editar a mano.\nexport const cortesFerrandis=[\n'+filas.join(',\n')+'\n]\n')
console.log(filas.length,'cortes')
