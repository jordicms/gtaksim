import {carriles,extremos} from './extremos.js'
import {marcasLote} from '../marcas.js'
import {roadArrow} from '../markings.js'
import {edge} from '../curbs.js'

// Posiciones medidas sobre el eje del juego. Ver fichas y vistas de calle
// en docs/fidelidad/viario/c4r. Frecuencia de semáforo simulada como en A.
const sur=467794307,norte=467794300,alto=343272066
const boca=469742615,centro=23958841,este=23995945,oeste=71810116,corte=169409381
const crema={color:'#f5e5cd',step:4.7,ink:'#b96d58'}
const bandas={...crema,band:'#b46d5b'}
const stopSur=-749.4,stopNorte=-777.3,stopEste=-459.1,stopOeste=-491.4

// La pareja de flechas cambia de lado al pasar el cruce. Las dos
// aproximaciones longitudinales tienen salida hacia poniente.
export function configura(plan){
 const {runs}=plan
 // Los tres giros de Barcelona comparten la misma superficie útil.
 // El coche que está girando ocupa también parte del siguiente cruce.
 plan.junctions=[[[-701.3,-778.1],[-696.9,-784.2],[-690.6,-793]]]
 for(const r of runs.values()){
   const {id}=r
   carriles(r)
   if([sur,norte,alto,centro,este,oeste,24031081,24030582,corte].includes(id))r.lit=true
   if([sur,norte,alto,centro,oeste,24031081].includes(id))r.tiles=crema
   if(id===corte)r.tiles=bandas
   if(id===norte||id===alto)r.divider=true
   if(id===sur||id===norte){
     r.lane=(forward,seed)=>{
       if(forward!==(id===sur))return 3.26
       return (id===sur)===(seed<.31)?0:3.26
     }
     r.turn={node:[-474,-766.7],accept:(next,seed)=>(next===centro)===(seed<.31)}
   }
   if(id===boca){
     r.lane=(_,seed)=>seed<.34?-1.65:1.65
     r.turn={node:[-474,-766.7],accept:(next,seed)=>seed<.34?next===sur:next===norte||next===centro}
   }
   if(r.turn){
     r.guide=(forward,path,i)=>{
       // Usa la primera salida real después del cruce para elegir flecha.
       for(let j=i;j<Math.min(i+10,path.length-1);j++){
         if(Math.hypot(path[j][0]+474,path[j][1]+766.7)>.02)continue
         const [x,z]=path[j+1]
         return r.lane(forward,(id===boca?z>-766:x<-477)?0:1)
       }
       return r.lane(forward,1)
     }
   }
   if(id===centro||id===alto)r.guide=()=>r.w/4
   for(const m of r.marks){
     if(id===sur)m.signal='avenue'
     if(id===boca||id===centro&&m.p[0]>-550)m.signal='torre'
   }
 }
}

export function elementos({run,light,row,sign,place}){
 const s=run(sur),n=run(norte),h=run(alto),e=run(este),c=run(centro),b=run(boca),w=run(oeste),r=run(corte)
 light(s,stopSur,1,'avenue',[2.26,5.55],5.55)
 light(n,stopNorte,-1,'avenue',[2.85,5.95],6.1)
 light(b,stopEste,1,'torre',[2.18,5.48],3.84)
 // Al oeste el sentido pasante es hacia el interior. El semáforo da la
 // cara a la aproximación contraria.
 light(c,stopOeste,-1,'torre',[],3.62)
 sign(b,-464.6,-4.12,'closed',true)
 sign(b,-464.6,4.14,'closed',true)
 sign(b,-456.96,3.83,'stop')
 place(n,-779,-6.14,'litter')
 place(b,-454.9,3.86,'litter')
 row(s,1,.59,'lamp',[-735.4])
 row(n,-1,.59,'lamp',[-799.7])
 row(h,1,.55,'lamp',[-838.8,-869.4])
 row(h,-1,.56,'lamp',[-853,-892.5])
 // Fuste estimado bajo copa. Se reservan los vados y las bocas antes
 // de colocar cada árbol. La distancia varía con el tramo descubierto.
 // En la acera norte no hay plátanos hasta pasado Conde Bau (vista aérea y V2024).
 row(e,1,.51,'tree',[-226,-246,-257,-269,-280,-290,-300,-312,-323,-334,-344,-355,-365,-377,-388,-399,-410],'plane')
 row(e,-1,.51,'tree',[-120,-133,-144,-155,-166,-178,-197,-207,-231,-250,-262,-272,-283,-294,-303,-314,-325,-337,-348,-359,-369,-381,-391,-403,-414],'plane')
 row(e,-1,.52,'lamp',[-137,-172,-216,-254,-287,-320,-353,-386,-420])
 row(c,-1,.51,'tree',[-502,-512,-523,-533,-549,-570,-582,-593,-605,-617,-630,-643,-655],'plane')
 row(c,-1,.53,'lamp',[-495,-529,-575,-610,-648])
 place(e,-339,e.w/2+1.15,'container','gray')
 place(c,-614,-5.7,'litter')
 for(const k of [-1,1])row(w,k,.51,'tree',k<0?[-736,-748,-762,-774,-788,-802,-814,-830]:[-730,-745,-758,-771,-784,-797,-810,-824,-838],'plane')
 row(w,-1,.59,'lamp',[-741,-780,-820])
 const col=run(24031081)
 row(col,1,.48,'tree',[-827,-817,-805,-794,-785,-774,-763,-752,-740,-729,-718,-707,-696,-686,-674,-666],'small')
 row(col,-1,.48,'tree',[-799,-787,-776,-765,-754,-743,-731,-720,-709,-698,-687,-677,-665],'small')
 row(col,1,.52,'lamp',[-810,-768,-723,-680])
 row(run(24030582),1,.58,'lamp',[-783,-817,-848,-881])
 // Macetas blancas con yuca junto al bordillo (Conde Bau 51, noviembre de 2024).
 for(const [z,d]of [[-811.3,-3.22],[-821.4,2.05]])place(run(24030582),z,d,'planter','yuca')
 if(r){
   row(r,-1,.22,'peg',[-732.1,-733.75,-735.4,-737.05,-738.7,-740.35])
   row(r,1,1.26,'container',[-731,-732.75,-734.5])
   place(r,-738.35,3.17,'bench')
 }
}

export function dibuja(view){
 marcasLote(view)
 extremos(view)
 const {viario,paint,strip}=view,run=id=>viario.runs.get(id)
 const line=(p,q,w=.12,c='#fffdf2',y=.04)=>strip(paint,p,q,w,0,y,c)
 const arrow=roadArrow(line)
 const point=(r,n,d)=>r.at(r.chain(n),d)
 const bar=(r,n,d,f)=>line(point(r,n,d),point(r,n,f),.38)
 function axis(r,a,b,d,e=d,step=0){
   const lo=r.chain(a),hi=r.chain(b)
   if(hi-lo<.1)return
   const pt=s=>r.at(s,d+(e-d)*(s-lo)/(hi-lo))
   const stride=step||3.2
   for(let s=lo;s<hi-.02;s+=stride)line(pt(s),pt(Math.min(hi,s+(step?stride*.49:stride))))
 }
 function double(r,a,b,d,e=d){
   for(const k of [-.135,.135])axis(r,a,b,d+k,e+k)
 }
 const s=run(sur),n=run(norte),h=run(alto),b=run(boca),c=run(centro),r=run(corte)
 if(s){
   double(s,-720,-751.6,-1.62)
   axis(s,-720,stopSur,1.61,1.61,3.84)
   bar(s,stopSur,-1.43,4.94)
   for(const z of [-721.9,-742.4]){
     arrow(point(s,z,3.26),s.angle(s.chain(z)))
     arrow(point(s,z,0),s.angle(s.chain(z)),-1)
   }
 }
 if(n){
   double(n,stopNorte,-803,1.14)
   double(n,-803,-818.9,1.14,0)
   axis(n,stopNorte,-816.8,-1.81,-2.16,4.2)
   bar(n,stopNorte,-5.45,1.03)
   for(const z of [-781.7,-807.8]){
     const a=n.angle(n.chain(z))+Math.PI
     arrow(point(n,z,-3.49),a,1)
     arrow(point(n,z,-.19),a)
   }
 }
 const e=run(este)
 if(e){
   // Bordillos amarillos antes del cruce de X −186.
   for(const [d,a,b] of [[-e.w/2-1.92,-156.5,-172],[e.w/2+2.12,-159,-171]])line(point(e,a,d),point(e,b,d),.15,'#ecbb47')
   axis(e,-156,-178,-e.w/2,-e.w/2,3.84)
 }
 if(h){
   double(h,-818.9,-877.1,0)
   double(h,-882.1,-900,0)
   for(const k of [-1,1]){
     line(point(h,-819,k*5.45),point(h,-831,k*3.35))
     for(let j=0;j<6;j++){
       const z=-819.4-j*1.65
       line(point(h,z,k*5.42),point(h,z-1.42,k*(5.2-j*.27)),.31)
     }
   }
 }
 if(b){
   axis(b,-431,stopEste,0,0,4)
   bar(b,stopEste,-3.3,3.3)
   line(point(b,-433,-3.14),point(b,-458.6,-3.14),.13,'#f9c340')
 }
 if(c)bar(c,stopOeste,-3.02,0)
 if(r){
   const side=(n,k,d)=>point(r,n,k*(edge(r,r.chain(n),k)-d))
   line(side(-725.2,-1,.09),side(-741.9,-1,.09),.16,'#ffcb41')
   for(let i=0;i<5;i++){
     const n=-727.2-1.87*i
     line(side(n,1,.1),side(n-1.61,1,-1.43),.14,'#ffcb41')
   }
 }
}
