import {move,yaw} from '../../geo.js'
import {roadStop} from '../markings.js'

// La punta blanca divide dos sentidos que el grafo reúne en un nodo.
// El carril de entrada se mantiene en el lado sur hasta superar la cuña.
const stop=[-691.59,-781.89]
export function carriles(r){
 if(r.id===71810115){
   r.lane=()=>1.51
   r.guide=r.lane
 }
 if(r.id===71810133){
   r.stop=stop
   r.lane=()=>.38
   r.guide=r.lane
 }
}

export function extremos({viario,paint,strip}){
 const blanca='#fffdf2',amarilla='#f4bf35'
 const line=(p,q,w=.112,c=blanca,y=.045)=>strip(paint,p,q,w,0,y,c)
 // Cuñas a ras del cruce. Las orillas de la isleta apuntan hacia la
 // embocadura de los dos giros y no constituyen una barrera invisible.
 function hatch(p,q,t,n){
   const along=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]
   line(p,q,.135)
   line(p,t,.135)
   line(t,q,.135)
   for(let j=1;j<n;j++)line(along(p,q,j/n),along(p,t,(j+.44)/n),.22)
 }
 const r=viario.runs.get(71810133)
 if(r){
   hatch([-684.1,-778.18],[-693.6,-778.07],[-692.8,-779.35],6)
   hatch([-684.3,-782.2],[-690.56,-784.5],[-688.3,-788.76],5)
   const pos=stop
   const a=yaw(pos,[-696.9,-784.2])
   line(move(pos,a,0,-1.47),move(pos,a,0,1.52),.36)
   roadStop(line)(move(pos,a,-2.36),a,1.08)
 }
 // El tramo junto a la arena es un fondo de saco reservado. Se prolonga
 // el color del pavimento real sobre el paseo que ya construye villas.js.
 const sur=viario.runs.get(24034513),fin=viario.runs.get(46261227)
 if(!sur||!fin)return
 const band=(r,lo,hi,d,w,c,h=.051)=>{
   for(let s=lo;s<hi-.02;s+=1.42)line(r.at(s,d),r.at(Math.min(s+1.43,hi),d),w,c,h)
 }
 for(let s=3.12;s<sur.length-2;s+=3.8)line(sur.at(s,-1.85),sur.at(s+1.89,-1.85),.11)
 for(const s of [2.4,14.4])line(sur.at(s,1.83),sur.at(s,3.8),.13,amarilla)
 band(sur,2.4,14.4,1.83,.13,amarilla)
 // El color termina antes de la embocadura de la pasarela.
 const end=fin.chain(-803.4)
 band(fin,0,end,0,2.76,'#b56759')
 for(const k of [-1,1]){
   band(fin,1.3,end,k*2.35,1.93,'#729fb7')
   band(fin,1.3,end,k*1.41,.096,amarilla,.058)
   band(fin,1.3,end,k*3.29,.096,amarilla,.058)
   for(const s of [1.3,end])line(fin.at(s,k*1.41),fin.at(s,k*3.29),.096,amarilla,.058)
 }
 const last=fin.chain(-806.32)
 for(const d of [-3.23,3.23])line(fin.at(end,d),fin.at(last,d),.126,amarilla,.062)
 for(const s of [end,last])line(fin.at(s,-3.23),fin.at(s,3.23),.126,amarilla,.062)
 for(let i=0;i<4;i++){
   const d=-3.23+1.615*i
   line(fin.at(end,d),fin.at(last,d+1.615),.106,amarilla,.062)
   line(fin.at(last,d),fin.at(end,d+1.615),.106,amarilla,.062)
 }
}
