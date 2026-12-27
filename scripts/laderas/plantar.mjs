// Pasa las copas medidas en la ortofoto a la ciudad: quita las que caen en calle,
// casa, puerta o piscina, estrecha las que rozan y escribe src/flora/plantado/<zona>.js.
//   node scripts/laderas/plantar.mjs <carpeta con med-<zona>.json> [zona…]
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {zonas,casilla} from './zonas.mjs'
import {map,aCasa,aAgua,aCierre,aPuerta,aCoche,aLlegada,aCalle,enAcera,enPlaya,ajeno,reservado,reja} from './ciudad.mjs'
import {encaje} from './encaje.mjs'
const encaja=encaje(map,aCierre)
// Lo que da aCalle cuando no hay ninguna calle cerca.
const LEJOS=aCalle(9e5,9e5)-.01
const [carpeta,...pedidas]=process.argv.slice(2)
const B='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const especies=['pino','olivo','mata','naranjo','joven','cipres']
const azar=(x,z)=>{const s=Math.sin(x*12.9898+z*78.233)*43758.5453;return s-Math.floor(s)}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
for(const [nombre,z] of Object.entries(zonas)){
 if(pedidas.length&&!pedidas.includes(nombre))continue
 const suyas=new Set(z.casillas),porCasilla=new Map(),fuera={},q=new URL('../../src/laderas/'+nombre+'.js',import.meta.url)
 const obra=existsSync(q)?await import(q):{muros:'',sendas:''},lee=t=>t?t.split('\n').map(l=>l.split(' ').map(v=>v/10)):[]
 // Sobre el bancal sí se planta: basta con no pisar el muro.
 const aMuro=reja(lee(obra.muros).map(([x,w,X,W])=>[[x,w],[X,W]]),5,true)
 const aSenda=reja(lee(obra.sendas).map(([x,w,X,W])=>[[x,w],[X,W]]),5,true)
 let total=0
 for(const [x,w,medido,clase] of JSON.parse(readFileSync(`${carpeta}/med-${nombre}.json`))){
   const no=k=>{fuera[k]=(fuera[k]||0)+1},c=casilla(x,w);let r=medido,tipo=clase
   if(!suyas.has(c)){no('otra casilla');continue}
   // Lo que se mide en la arena y en el agua son sombras y reflejos, y los árboles del
   // paseo ya los pone el propio paseo.
   if(enPlaya(x,w)){no('paseo, arena o mar');continue}
   const bajo=tipo==='mata'||tipo==='naranjo'||tipo==='joven',margen=bajo?.15:-.35
   const casa=aCasa(x,w),calle=aCalle(x,w),agua=aAgua(x,w),puerta=aPuerta(x,w),coche=aCoche(x,w),llega=aLlegada(x,w)
   if(casa<.8){no('casa');continue}
   if(calle<.8){no('calle');continue}
   if(agua<.9||puerta<1.2||coche<1.7||llega<1.7){no('paso');continue}
   if(aMuro(x,w)<(bajo?.4:.7)||aSenda(x,w)<1.15){no('muro o senda');continue}
   if(aCierre(x,w)<(bajo?.8:.6)){no('cierre');continue}
   if(reservado(x,w)<.4||ajeno(x,w)){no('ajeno');continue}
   if(enAcera(x,w,.6)){no('acera');continue}
   if(z.clarea&&calle>=LEJOS&&casa>7&&azar(w,x)<.5){no('pinar lejano');continue}
   r=Math.min(r,casa-margen,calle-.15,agua+.2,puerta-.2+(bajo?0:.6),coche-.7,llega-.6)
   if(bajo)r=Math.min(r,aSenda(x,w)-.6)
   if(r<(bajo?.45:.8)){no('sin sitio');continue}
   const a=azar(x,w)
   // Lo estrecho y alto junto a una casa suele ser un ciprés.
   if(tipo==='pino'&&r<1.35&&casa<7&&a<.45)tipo='cipres'
   const cabe=encaja(x,w,tipo,r)
   if(!cabe){no('acera o bordillo');continue}
   tipo=cabe.especie;r=cabe.r
   const h=tipo==='pino'?clamp(3.2+2*medido,5,11.5)*(.9+.2*a):tipo==='cipres'?4.6+3*a:tipo==='olivo'?clamp(1.9+medido*.95,2.7,4.8)*(.92+.16*a):
     tipo==='naranjo'?2.3+.6*a:tipo==='joven'?1.3+.35*a:clamp(.7+r*.55,.9,1.9)*(.85+.3*a)
   const [i,j]=c.split(',').map(Number),cod=v=>{const n=clamp(Math.round(v/180*4096),0,4095);return B[n>>6]+B[n&63]}
   if(!porCasilla.has(c))porCasilla.set(c,[])
   porCasilla.get(c).push(cod(x-i*180)+cod(w-j*180)+especies.indexOf(tipo)+B[clamp(Math.round(h*5),0,63)]+B[clamp(Math.round(r*10),0,63)]);total++
 }
 for(const c of z.casillas)if(!porCasilla.has(c))porCasilla.set(c,[])
 writeFileSync(new URL('../../src/flora/plantado/'+nombre+'.js',import.meta.url),`// Generado por scripts/laderas/plantar.mjs con las copas de la ortofoto PNOA 2024. No editar.
// Siete letras por árbol: x, z, especie, alto y radio de copa.
export default {${z.casillas.map(c=>`\n '${c}':'${porCasilla.get(c).join('')}'`).join(',')}
}
`)
 console.log(nombre,total,JSON.stringify(fuera))
}
