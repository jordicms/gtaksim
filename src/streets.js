import {dist} from './geo.js'

// Extend the centre along Albéniz and the western end of Il·lustració.
// A crossing road must not decorate gardens beyond those blocks.
export const inTown=(x,z)=>x> -1430&&x< -685&&z> -730&&
 (z<265||x> -1015&&x< -805&&z<296||x> -1182&&x< -1028&&z<365)
export const byNaves=r=>r.id===586081323||r.id===387486688||r.id===170245643||r.id===23972494||r.id===24883036
export const byTorres=r=>r.id===374568960||r.id===23946286||r.id===23945682||r.id===223025592||r.id===586081314
export const byBodolz=r=>r.id===23957833||r.id===24020081||r.id===24020082
export const bySequiota=r=>r.id===23957522||r.id===23957692
export const bySegarra=r=>r.id===105892225||r.id===263078631
export const byColon=r=>r.id===23957571
export const byAlbeniz=r=>r.id===24020079||r.id===215621392
export const byTarrega=r=>r.id===24807449
export const byCubells=r=>r.id===23970101||r.id===23977154||r.id===23970080
export const byDesert=r=>r.id===23911012||r.id===586081324||r.id===38620392||r.id===23977070
export const bySanguesa=r=>r.id===23957565||r.id===170564754
export const byCamins=r=>r.id===23970224
export const byOliveres=r=>r.id===23958107||r.id===586081335
export const parkingStrip=r=>byCamins(r)||bySanguesa(r)||byOliveres(r)||byTarrega(r)||byCubells(r)||byBodolz(r)||bySequiota(r)||byColon(r)||byAlbeniz(r)
// The standard one-way width includes the two flush pavement strips here.
// These are estimates of the running lane between posts, in metres.
const singleFile=new Map([
 [23957565,3.33],[170564754,3.32],[23970224,3.28],
 [23970101,3.28],[23970080,3.29],[24807449,3.26],
 [23957571,3.34],[24020079,3.31],[215621392,3.33],[263078631,3.27],
 [23957476,3.04],[23957721,3.06],[43941624,2.88],[23957548,3.14],
 [105892229,3.08],[38620392,3.35],[23995531,3.2],[23957692,3.32],[23957522,3.32]
])
export const laneWidth=r=>singleFile.get(r.id)??r.w
export const centreLane=r=>r.id===55378185||r.id===664892697||r.id===586081225||singleFile.has(r.id)
export const pavedLane=r=>singleFile.has(r.id)&&r.id!==38620392&&!parkingStrip(r)&&!bySegarra(r)
export function streetType(r){
 // The two halves are paved alike. The eastern one stays pedestrian.
 if(byCamins(r))return 'camins'
 if(bySanguesa(r))return 'sanguesa'
 if(byOliveres(r))return 'oliveres'
 if(byTarrega(r))return 'tarrega'
 if(byCubells(r))return 'cubells'
 if(byDesert(r))return 'desert'
 if(bySegarra(r))return 'segarra'
 if(byAlbeniz(r))return 'albeniz'
 if(byColon(r))return 'colon'
 if(r.walk)return
 if(bySequiota(r))return 'sequiota'
 if(byBodolz(r))return 'bodolz'
 if(r.name==='Carrer Sant Tomàs'||r.name==='Carrer de Sant Tomàs')return 'tomas'
 if(r.id===23946323)return 'bayer'
 if(r.name==='Carrer de Santa Àgueda')return 'agueda'
 if(r.id===23970425)return 'comba'
 if(r.id===24883037)return 'estacio'
}
function secondary(r){
 const name=r.name||''
 if(!/^(Carrer|Calle|Avinguda|Plaça|Passeig de|Strasse) /.test(name))return
 if(r.walk&&r.kind!=='pedestrian'&&r.kind!=='steps')return
 if(name.startsWith('Avinguda ')||name==="Carrer de l'Estatut")return 'avenue'
 if(name==='Carrer de la Pau'||name==='Carrer de la Mar'||name==='Carrer de Correus'||
    name==='Carrer de les Creus'||name==='Carrer el Trinquet'||name==='Plaça de la Constitució')return 'cross'
 if(name==='Passeig de Pérez Bayer'||name==="Plaça de l'Estació")return 'promenade'
 return 'lane'
}

// A short list per 40 m square. Expand each road segment once by the
// maximum sight line instead of testing every edge against every street.
const cell=x=>Math.floor(x/40)
export function streetIndex(roads){
 const grid=new Map()
 for(const r of roads){
   // Both approaches to Castelló have a separate promenade plan, but
   // use the same street name and wall plaques in the walking tour.
   const gual=r.id===24020175||r.id===24020118
   // Extend the frontages along Évian and the block between the
   // bicycle shop, the dry cleaner and the spa. Leave the path free.
   const main=streetType(r)||(gual||byTorres(r)||byNaves(r)||r.id===24018662||r.id===23972583?'lane':undefined),kind=main||secondary(r)
   if(!kind)continue
   for(let i=1;i<r.p.length;i++){
     const a=r.p[i-1],b=r.p[i]
     const left=Math.min(a[0],b[0])-14.5,right=Math.max(a[0],b[0])+14.5
     const top=Math.min(a[1],b[1])-14.5,bottom=Math.max(a[1],b[1])+14.5
     if(!main&&(left> -685||right< -1430||top>365||bottom< -730))continue
     const l=dist(a,b)
     if(!l)continue
     const q={a,b,l,kind,main,width:laneWidth(r),id:r.id,name:r.name==='Carrer de Sant Tomàs'?'Carrer Sant Tomàs':r.name}
     for(let x=cell(left);x<=cell(right);x++)for(let z=cell(top);z<=cell(bottom);z++){
       const key=x+z*10000
       if(!grid.has(key))grid.set(key,[])
       grid.get(key).push(q)
     }
   }
 }
 const empty=[]
 return (x,z)=>grid.get(cell(x)+cell(z)*10000)||empty
}

// Plaster, glazing and enamel street names share the same draw call.
// The right strip has three columns of 32 labels at 170 by 60 pixels.
export const atlasWidth=2048,atlasHeight=2048
// Larger cells for the main doors and windows, smaller paired cells
// below for masonry, enclosed balconies, barred windows and arches.
export const wallTile=i=>i>=30?[(i-30)*128,1920,128,128]:i<12?[i%4*384,Math.floor(i/4)*384,384,384]:
 [(i-12)%6*256,1152+Math.floor((i-12)/6)*256,256,256]
export const plateTile=i=>[1536+i%3*170,Math.floor(i/3)*60,170,60]
export function streetPlates(sites,labels){
 const places=new Map()
 // Prefer the visible returns at the ends of blocks. Keep a minimum
 // separation between repeats even when OSM has split a road in two.
 sites.sort((a,b)=>a.score-b.score)
 for(const {q,p,front} of sites){
   if(!q.name)continue
   if(!places.has(q.name)){
     if(labels.length>=96)continue
     places.set(q.name,{id:labels.length,points:[]})
     labels.push(q.name)
   }
   const {id,points}=places.get(q.name)
   if(points.some(v=>dist(v,p)<68))continue
   points.push(p)
   front.plate=id
 }
}
