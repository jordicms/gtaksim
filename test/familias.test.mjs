import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {centreFinish} from '../src/centreFinish.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {edgeMark,residentialFronts,homeTile} from '../src/rowHomes.js'
import {rowGardens} from '../src/rowGardens.js'
import {collections,serial,neighbours} from '../scripts/familias.mjs'
import {elevation,buildingIndex,nearRoad,dist} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {poolIndex} from '../src/pools.js'
import {recipe,details,STRIDE,shell,skyline} from '../src/blocks.js'
import survey from '../data/cubiertas.json' with {type:'json'}
import map from '../data/benicassim.json' with {type:'json'}

const {series,plans}=collections(map,survey)
const {fronts,surveyed,buildings,labels}=cityBlocks(map)
const height=elevation(map)
const ratio=(a,b)=>Math.min(a,b)/Math.max(a,b)
const addressed=series.flatMap(t=>t.row)
const measured=(b,i=0)=>recipe([b],i,-i,height,()=>0,fronts)
// Una casa con la trasera medida lleva los huecos de esa trasera, y los índices se corren.
// Se comprueba que el frente se dibuja igual de lejos y se mira el diseño de la familia solo.
const caras=t=>new Set(Array.from({length:t.position.length/18},(_,k)=>[...Array.from(t.position.slice(k*18,k*18+18),v=>v.toFixed(2)),...Array.from(t.uv.slice(k*12,k*12+12),v=>v.toFixed(2))].join()))
function soloFrente(b,spec){
 const suyas=fronts.elevations.get(b),frentes=Object.keys(spec.group[0].fronts).filter(i=>!suyas?.[i])
 if(!suyas||!frentes.length)return spec
 const solo=recipe([b],0,0,height,()=>0,new Map([[b,fronts.get(b)]])),real=caras(skyline(spec).tops),far=[...caras(skyline(solo).tops)]
 for(const i of frentes)assert.ok(real.has(far[i]),'El frente cambia de lejos en '+buildings.indexOf(b))
 return solo
}
const checked=plans.rows.filter(r=>r[5])

test('Las familias se regeneran sin perder viviendas al cambiar de sector o de calle',()=>{
 assert.equal(serial(plans),read('data/familias.json','utf8'),'Ejecuta npm run familias')
 assert.equal(new Set(addressed.map(t=>t.bi)).size,addressed.length)
 assert.ok(addressed.length>=1900)
 assert.ok(new Set(addressed.map(t=>t.road.name)).size>=315)
 assert.ok(checked.length>=12)
 assert.equal(labels.length,79)
 for(const {ref,row} of series){
   for(const q of row){
     const f=fronts.get(buildings[q.bi])[q.edge]
     assert.ok(f.module)
     assert.equal(f.module.bays,ref.bays)
     assert.equal(f.house,ref.house)
     assert.equal(f.module.paired,row.length>1)
     assert.equal(q.levels,buildings[ref.bi].levels)
     assert.ok(ratio(ref.width,q.w)>.81&&q.w/ref.bays>=2.21&&q.w/ref.bays<4.77)
     assert.ok(row.length===1||row.some(n=>n!==q&&neighbours(n,q)))
     assert.ok(f.reach<=q.d-q.road.w*.5-.32)
     assert.ok(!f.stores&&!f.upper&&f.plate==null)
   }
 }
})
test('Se conservan los comercios, los lugares singulares, las placas y la hilera de Ferrocarril',()=>{
 for(const [b,r] of surveyed)for(const [i,t] of Object.entries(r)){
   if(t.stores||t.house||t.plate!=null||t.style==='school'||t.upper!=null||t.tint)
     assert.equal(fronts.get(b)[i],t)
 }
 const [bi,i,mark,bays,row]=checked[0]
 const b=buildings[row[0][0]]
 for(const rows of [[[bi,i,mark+1,bays,row]],[[bi,i,mark,bays,[[row[0][0],row[0][1],0,-102]]]]]){
   assert.equal(residentialFronts(buildings,surveyed,{rows,pairs:[]}).get(b),surveyed.get(b))
 }
 const homes=addressed.map(q=>buildings[q.bi])
 assert.ok(homes.every(b=>!fronts.finishes.has(b)))
 assert.ok(homes.every(b=>!b.arcade&&!b.holes?.length))
})
test('La disposición se refleja por parejas, las persianas varían y se evitan las piscinas',()=>{
 const pool=poolIndex(map),ids=new Set()
 let closed=0,mirrors=0
 for(const [bi,i,mark,bays,run,site] of plans.rows){
   const choices=[]
   for(const [k,[index,j,stamp,gap,blocked=0]] of run.entries()){
     const b=buildings[index],t=fronts.get(b)[j],m=t.module
     const {entry,gate}=m
     assert.equal(stamp,edgeMark(b,j))
     if(entry<0)closed++
     if(blocked){
       assert.equal(gate,-1)
       if(blocked===3)assert.equal(entry,-1)
       if(entry===0)assert.equal(blocked&1,0)
       if(entry===bays-1)assert.equal(blocked&2,0)
     }
     if(entry>=0&&run.length>1&&!blocked){
       assert.equal(entry,k%2?0:bays-1)
       mirrors++
     }
     if(site)ids.add(site)
     choices.push([homeTile(t,0),homeTile(t,1,1)].join('/'))
     if(site==='ochre'){
       assert.equal(entry,-1)
       assert.equal(gate,-1)
     }
   }
   if(site==='colom'||site==='comin')assert.ok(new Set(choices).size>1)
 }
 assert.ok(mirrors>150&&closed>10)
 assert.ok(ids.has('ochre')&&ids.has('colom')&&ids.has('comin'))
 for(const {bi,edge,x,z,d,w,dx,dz,side,nx,nz,road} of addressed){
   const {entry,bays}=fronts.get(buildings[bi])[edge].module
   if(entry<0)continue
   const u=side*w*((entry+.5)/bays-.5)
   for(let v=.28;v<d-road.w*.5;v+=.62)assert.ok(!pool(x+dx*u+nx*v,z+dz*u+nz*v,1.08))
 }
})
test('Los conjuntos interiores comparten acabado, también a distancia',()=>{
 assert.ok(plans.pairs.length>=215&&fronts.finishes.size>=660)
 assert.equal(fronts.finishes.size,plans.pairs.flat().length)
 for(const group of plans.pairs){
   const exemplar=fronts.finishes.get(buildings[group[0][0]])
   for(const [i] of group){
     assert.ok(!surveyed.has(buildings[i]))
     assert.equal(fronts.finishes.get(buildings[i]),exemplar)
     assert.equal(measured(buildings[i]).group[0].family,exemplar)
   }
 }
 // Primer conjunto sin alzado observado: en los que lo tienen, el primer
 // triángulo ya no es el paño genérico y lo cubre test/parcelas.test.mjs.
 const b=buildings[plans.pairs.find(g=>!fronts.elevations.has(buildings[g[0][0]]))[0][0]],spec=measured(b)
 assert.ok(!fronts.elevations.has(b))
 assert.deepEqual(shell(spec).skin.color.slice(0,3),skyline(spec).tops.color.slice(0,3))
 assert.deepEqual(skyline(spec).tops.color.slice(0,3),skyline(measured(b,3)).tops.color.slice(0,3))
})
test('Los laterales reutilizan huecos por altura y anchura, sin duplicar carteles, portales ni garajes',()=>{
 const seen=new Set(),homes=new Set()
 let balconies=0,hidden=0
 for(const [bi,ei,stamp,bays,run] of plans.sides){
   const source=buildings[bi],sample=surveyed.get(source)[ei]
   assert.equal(edgeMark(source,ei),stamp)
   assert.ok(sample.house&&!sample.nonResidential)
   const width=dist(source.p[ei],source.p[(ei+1)%source.p.length])
   for(const [i,j,mark,reach,blocked=0] of run){
     const key=i+'/'+j,b=buildings[i],f=fronts.get(b)[j]
     assert.ok(!seen.has(key),key)
     seen.add(key);homes.add(i)
     // Hilera retirada porque un volumen observado ocupa el hueco vecino.
     if(!f&&fronts.buried.some(t=>t[0]===b&&t[1]===j))continue
     assert.equal(f.style,'side',key)
     assert.equal(f.module.bays,bays)
     assert.equal(f.module.blocked,blocked)
     assert.ok(!surveyed.has(b)&&!f.stores&&f.plate==null&&f.upper==null)
     assert.equal(f.module.entry,-1)
     assert.equal(f.module.gate,-1)
     assert.equal(edgeMark(b,j),mark)
     assert.equal(f.side,Math.sign(reach))
     assert.equal(source.levels,b.levels)
     assert.ok(Math.abs(source.h-b.h)<=.59)
     const w=dist(b.p[j],b.p[(j+1)%b.p.length])
     assert.ok(ratio(width,w)>.81&&w/bays>=2.21&&w/bays<4.77)
     for(let k=0;k<bays;k++){
       const tile=homeTile(f,k)
       if(tile===-1)hidden++
       assert.equal(tile===-1,!!(blocked&(1<<k)))
       assert.ok(tile===-1||[22,23,30,31,32,33,34,35].includes(tile))
       assert.ok([22,23,30,31,32,33,34,35,36,37,42,43].includes(homeTile(f,k,1)))
     }
     if(f.module.balcony){
       assert.ok(!blocked&&f.reach>.88&&bays>1)
       balconies++
     }
   }
 }
 assert.ok(seen.size>5000&&homes.size>2850&&balconies>1800&&hidden>2300)
 const [ref,edge,stamp,bays,run]=plans.sides[0]
 const [i,j,mark,gap]=run[0],target=buildings[i]
 for(const sides of [[[ref,edge,stamp+1,bays,run]],[[ref,edge,stamp,bays,[[i,j,mark+1,gap]]]]])
   assert.ok(!residentialFronts(buildings,surveyed,{sides,rows:[],pairs:[]}).has(target))
})

test('Un volumen bajo oculta solo los huecos de abajo y las medianeras quedan libres',()=>{
 const solid=buildingIndex(buildings),upper=buildingIndex(buildings.filter(b=>b.levels>=2)),water=poolIndex(map)
 let withdrawn=0
 for(const [,,,,run] of plans.sides)for(const [i,j] of run){
   const b=buildings[i],a=b.p[j],end=b.p[(j+1)%b.p.length],len=dist(a,end)
   // Un alzado observado sustituye a los huecos deducidos de esa cara. Una
   // hilera enterrada por un volumen observado nuevo se retira entera.
   if(fronts.elevations.get(b)?.[j])continue
   if(!fronts.get(b)[j]){
     assert.ok(fronts.buried.some(t=>t[0]===b&&t[1]===j),i+'/'+j)
     withdrawn++
     continue
   }
   const {side,module:{bays,balcony,blocked}}=fronts.get(b)[j]
   const dx=side*(end[0]-a[0])/len,dz=side*(end[1]-a[1])/len
   const pt=(u,v)=>[(a[0]+end[0])*.5+dx*u-dz*v,(a[1]+end[1])*.5+dz*u+dx*v]
   for(let k=0;k<bays;k++)for(const shift of [-.32,0,.32]){
     const x=len*((k+.5+shift)/bays-.5)
     const wall=pt(x,.117)
     assert.ok(!upper(...wall,.089),i+'/'+j)
     if(!(blocked&(1<<k)))assert.ok(!solid(...wall,.089),i+'/'+j)
     if(balcony){
       assert.ok(!solid(...pt(x,.664),.179))
       assert.ok(!water(...pt(x,.751),.083))
     }
   }
 }
 // Solo la medianera de 20792 hacia la parcela 5820 queda enterrada.
 assert.equal(withdrawn,1)
 assert.deepEqual(fronts.buried.map(([b,j])=>[buildings.indexOf(b),j]),[[20792,4]])
})

test('Las hileras de Cremaller, Sarasate y Delibes conservan sus suelos, perfiles y balcones al alejarse',()=>{
 const before=residentialFronts(buildings,surveyed,{rows:plans.rows,pairs:plans.pairs})
 let railing=0
 // La hilera 9000, en CP 3604, ya tiene fachada medida: su sitio lo ocupa 7809.
 for(const [first,count] of [[18759,14],[7830,16],[8580,12],[7809,9]]){
   const row=plans.pairs.find(q=>q[0][0]===first)
   assert.equal(row.length,count)
   const trims=new Set()
   for(const [i] of row){
     const b=buildings[i],spec=measured(b),block=spec.group[0]
     const original=recipe([b],0,0,height,()=>0,before)
     assert.equal(block.base,original.group[0].base)
     assert.equal(block.h,b.h)
     assert.equal(block.p,b.p)
     const visto=soloFrente(b,spec),near=shell(visto),far=skyline(visto).tops
     assert.ok(near.town.uv.every(u=>u>=0&&u<=1))
     assert.ok(near.tops.position.every(Number.isFinite)&&far.position.every(Number.isFinite))
     for(const [edge,face] of Object.entries(block.fronts)){
       assert.equal(face.bottom,block.base)
       assert.equal(face.lintel,block.base+b.h)
       assert.equal(face.tint,block.family.tint)
       trims.add(face.module.trim)
       assert.equal(far.uv[edge*12+4],face.bays)
       assert.equal(far.uv[edge*12+3],b.levels)
       if(!face.module.balcony)continue
       const a=b.p[edge],end=b.p[(+edge+1)%b.p.length]
       const dx=(end[0]-a[0])/dist(a,end),dz=(end[1]-a[1])/dist(a,end)
       const x=a[0]+dx*.292-dz*face.side*.741,z=a[1]+dz*.292+dx*face.side*.741
       const corner=({position:p})=>p.some((v,k)=>k%3===0&&Math.hypot(v-x,p[k+2]-z)<.001)
       assert.ok(corner(far)&&corner(near.tops))
       railing++
     }
     const parts=details(spec)
     assert.ok(parts.every(Number.isFinite))
     for(let k=0;k<parts.length;k+=STRIDE)assert.ok(parts[k+5]>0&&parts[k+6]>0&&parts[k+7]>0)
   }
   assert.equal(trims.size,1)
 }
 assert.ok(railing>0)
})


const unpainted=b=>recipe([b],0,0,height,()=>0,new Map([[b,fronts.get(b)]]))

// A measured domestic elevation replaces all inferred openings on this
// house. Check the actual shell first, then exercise the family's original
// module separately. Neither layer may mask a missing face in the other.
const unmoduled=new Set(['18817/7','18817/11','20122/2','20124/3','20124/4',
 // Casillas del casco de B2: CP 5142, 5145, 5209, 5250, 5327, 5352, 5353 y 5537.
 '17856/3','17867/16','18270/3','18404/0','18905/0','18905/32','19015/3','19015/5','19023/11',
 '19775/4','19775/5','19775/6','19775/7',
 // B1: el cuartel, CP 5438.
 '19360/1',
 // C casco: segunda cara de casas en esquina, visible al levantar los volados.
 '21895/5','22710/0','344/3','341/0','786/16','21931/1','21845/0','22701/2',
 '21971/3','22698/6','22698/7','22698/8','22698/9','22517/1'])
function familyModules(b,block){
 const signed=fronts.elevations.get(b)
 if(!signed?.[0]?.domestic)return block.fronts
 const raw=fronts.get(b)
 assert.equal(block.fronts,undefined)
 assert.equal(block.p,b.p)
 const storeys=Object.values(signed).find(t=>t.storeys)?.storeys
 assert.equal(block.levels,storeys?.[0]??b.levels)
 assert.equal(block.h,storeys?.[1]??b.h)
 for(const [j,f] of Object.entries(raw)){
   // CP 5313, en Romerets. Dos caras de su bloque norte nunca recibieron un
   // módulo de familia y ahora llevan alzado medido. En B2 pasa lo mismo con
   // CP 5652, en Montevideo, y con CP 5654, en Uruguay, y en el casco norte
   // con las esquinas de la lista. No se admite otro caso.
   assert.ok(!f.stores)
   assert.equal(Boolean(f.module),!unmoduled.has(buildings.indexOf(b)+'/'+j))
   assert.ok(signed[j]?.source)
   assert.equal(block.elevations[j].source,signed[j].source)
   // B4.2 añade la marquesina plana, el pórtico y los anexos cerrados por
   // completo, cuyo primer paño ya es una continuación.
   if(signed[j].continuation)assert.ok(signed[0].shelter||signed[0].vegas||signed[0].curvedTerrace||
     signed[0].flatPatio||signed[0].colonnade||signed[0].continuation)
 }
 const job={group:[block],seed:517}
 assert.ok(!shell(job).town?.position.length)
 assert.ok(skyline(job).tops.position.length)
 const prototype=unpainted(b).group[0]
 return prototype.fronts
}

test('Los porches comparten material con la casa contigua y no se añaden portales a los anexos',()=>{
 const seen=new Set(),above=buildingIndex(buildings.filter(b=>b.levels>=2)),solid=buildingIndex(buildings),water=poolIndex(map)
 const joins=(a,b)=>a.p.some((p,i)=>b.p.some((q,j)=>dist(p,b.p[(j+1)%b.p.length])<.001&&dist(a.p[(i+1)%a.p.length],q)<.001))
 let covered=0,steps=0,observed=0
 for(const [owner,stamp,index,walls,through,viaStamp] of plans.wings){
   const b=buildings[index],source=buildings[owner]
   assert.ok(!seen.has(index)&&!surveyed.has(b)&&!surveyed.has(source))
   seen.add(index)
   assert.equal(edgeMark(source,0),stamp)
   assert.ok(source.levels>=b.levels&&b.levels<=2)
   if(through!=null){
     assert.equal(edgeMark(buildings[through],0),viaStamp)
     assert.ok(joins(source,buildings[through])&&joins(buildings[through],b))
     steps++
   }else assert.ok(joins(source,b))
   const spec=measured(b),block=spec.group[0],parent=measured(source).group[0]
   assert.equal(block.p,b.p)
   // La altura medida en un alzado observado sustituye a la genérica.
   const storeys=Object.values(fronts.elevations.get(b)||{}).find(t=>t.storeys)?.storeys
   if(storeys)observed++
   assert.equal(block.h,storeys?.[1]??b.h)
   // Un alzado observado puede fijar la cota en otra esquina de la planta.
   // Un cuerpo volado, como el de CP 4969, arranca a la altura de su forjado.
   const flight=Object.values(fronts.elevations.get(b)||{})[0]?.cantilever?.[0]??0
   assert.equal(block.base,height(...(fronts.joints.get(b)??b.p[0]))+flight)
   assert.equal(block.home.tint,(parent.home||parent.family).tint)
   assert.equal(block.home.band,(parent.home||parent.family).band)
   const modules=familyModules(b,block)
   assert.equal(Object.keys(modules).length,walls.length)
   for(const [j,mark,reach,bays,blocked] of walls){
     const f=modules[j],a=b.p[j],end=b.p[(j+1)%b.p.length]
     assert.equal(edgeMark(b,j),mark)
     assert.equal(f.module.wing,b.levels)
     assert.equal(f.style,'side')
     assert.equal(f.bays,bays)
     assert.equal(f.module.blocked,blocked)
     assert.equal(f.module.entry,-1)
     assert.equal(f.module.gate,-1)
     assert.ok(!f.plate&&!f.stores&&!f.module.balcony)
     assert.equal(f.side,Math.sign(reach))
     const w=dist(a,end),dx=f.side*(end[0]-a[0])/w,dz=f.side*(end[1]-a[1])/w
     const pt=(u,v)=>[(a[0]+end[0])*.5+dx*u-dz*v,(a[1]+end[1])*.5+dz*u+dx*v]
     for(let k=0;k<bays;k++){
       const tile=homeTile(f,k)
       assert.equal(tile===-1,!!(blocked&(1<<k)))
       if(tile===-1)covered++
       for(const shift of [-.32,0,.32]){
         const x=w*((k+.5+shift)/bays-.5)
         assert.ok(!above(...pt(x,.117),.089))
         if(tile!==-1)assert.ok(!solid(...pt(x,.117),.089))
         if(f.reach>.4&&b.levels===1){
           assert.ok(!solid(...pt(x,.664),.179))
           assert.ok(!water(...pt(x,.751),.083))
         }
       }
     }
   }
   const parts=details(spec)
   assert.ok(parts.every(Number.isFinite))
   for(let j=0;j<parts.length;j+=STRIDE)assert.ok(parts[j+5]>0&&parts[j+6]>0&&parts[j+7]>0)
 }
 assert.equal(seen.size,plans.wings.length)
 assert.ok(covered&&steps)
 // The two lower bays in front of this split three-storey building
 // are the porch roof. Both upper windows must remain visible.
 const [front]=Object.values(measured(buildings[8917]).group[0].fronts)
 assert.deepEqual([0,1].map(j=>homeTile(front,j)),[-1,-1])
 assert.ok([0,1].every(j=>homeTile(front,j,1)>0))
 for(const i of [3150,3152,18761,18762,18800,18801,7875,8603])assert.ok(seen.has(i))
})

test('Un nuevo vuelo catastral invalida también las coincidencias que pasaban por un saliente',()=>{
 const [root,stamp,child,walls,through,viaStamp]=plans.wings.find(r=>r[2]===3150)
 assert.equal(through,3151)
 assert.equal(root,3160)
 const pairs=plans.pairs.filter(row=>row.some(([i])=>i===root))
 const recover=wing=>residentialFronts(buildings,surveyed,{pairs,rows:[],wings:[wing]}).get(buildings[child])
 assert.ok(recover([root,stamp,child,walls,through,viaStamp]))
 assert.ok(!recover([root,stamp+1,child,walls,through,viaStamp]))
 assert.ok(!recover([root,stamp,child,walls,through,viaStamp+1]))
 const stale=walls.map(([i,stamp,...rest])=>[i,stamp+1,...rest])
 assert.ok(!recover([root,stamp,child,stale,through,viaStamp]))
})

test('La primera fila mantiene el color y el mismo número de plantas cerca y lejos',()=>{
 for(const [, , ,bays,run] of checked){
   for(const [i,j] of run){
     const b=buildings[i],drawn=measured(b)
     const painted=fronts.elevations.get(b)?.[0]?.domestic
     if(painted)familyModules(b,drawn.group[0])
     const spec=painted?unpainted(b):soloFrente(b,drawn),outer=skyline(spec).tops,near=shell(spec)
     assert.ok(near.town)
     assert.equal(outer.position.length,skyline(recipe([b],0,0,height,()=>0)).tops.position.length)
     const uv=outer.uv.slice(j*12,j*12+12)
     assert.equal(uv[4],bays)
     assert.equal(uv[3],b.levels)
     assert.ok(uv[1]<0)
     assert.ok(near.town.uv.every(u=>u>=0&&u<=1))
   }
 }
 const sample=addressed.map(q=>buildings[q.bi])
 const blocks=recipe(sample,0,0,height,()=>0,fronts)
 const data=details(blocks)
 assert.ok(data.every(Number.isFinite))
 for(let i=0;i<data.length;i+=STRIDE)assert.ok(data[i+5]>0&&data[i+6]>0&&data[i+7]>0)
 const homes=new Map(sample.map(b=>[b.p,b]))
 for(const b of blocks.group)for(const t of Object.values(familyModules(homes.get(b.p),b))){
   if(!t.module)continue
   const first=t.bottom+(t.lintel-t.bottom)/t.levels
   assert.ok(first-Math.max(...(t.sills||[t.bottom]))>2.549)
 }
})
test('La silueta lejana respeta cada planta de los bajos, los patios y las torres',()=>{
 const shapes=[]
 for(const levels of [1,2,3,7,18]){
   const p=[[1,4],[12,4],[12,16],[1,16]],holes=[[[5,7],[5,11],[9,11],[9,7]]]
   const b={p,h:levels*3.1+.4,levels,holes}
   const data=skyline(recipe([b],0,0,()=>27,()=>0)).tops
   for(let j=0;j<8;j++){
     const v=data.uv.slice(j*12,j*12+12)
     assert.equal(v[3],levels)
     assert.ok(v[1]<0&&v[1]>-1)
     assert.ok(Math.abs(v[1]+3*levels/b.h)<.00001)
   }
   shapes.push(data.position.length)
 }
 assert.equal(new Set(shapes).size,1)
 let plain=0
 for(const i of [19679,18914,19766,19890,20504,buildings.findIndex(b=>b.id==='kilkenny-centro-de-ingles')]){
   const b=buildings[i],spec=measured(b),block=spec.group[0]
   assert.equal(block.hotel,centreFinish(b))
   assert.ok(block.hotel)
   const far=skyline(spec).tops
   // Con un alzado observado la silueta ya no lleva un paño por cara y el
   // orden de los paños cambia. Esos frentes los cubre test/parcelas.test.mjs.
   if(fronts.elevations.has(b))continue
   plain++
   for(const [j,face] of Object.entries(block.fronts)){
     const uv=far.uv.slice(j*12,j*12+12)
     assert.equal(uv[3],b.levels)
     assert.equal(uv[4],face.bays)
     assert.ok(uv[1]<0)
   }
 }
 // Solo queda la academia Kilkenny: las otras cinco ya llevan alzado medido.
 assert.equal(plain,1)
})
test('Las piezas de una misma finca en Estatut comparten acabado a los dos lados de la esquina',()=>{
 for(const group of [[19706,19695,19696,19697,19692],[19675,19679],[18911,18913,18914,18917]]){
   const finish=centreFinish(buildings[group[0]])
   assert.ok(finish)
   for(const i of group){
     assert.equal(centreFinish(buildings[i]),finish)
     const spec=measured(buildings[i])
     assert.equal(spec.group[0].hotel,finish)
     for(const face of Object.values(spec.group[0].fronts||{}))assert.equal(face.tint,finish.body)
   }
 }
})
test('Los muros de los jardines dejan paso en la acera y no atraviesan viviendas ni piscinas',()=>{
 const fences=[],gardens=rowGardens(map,fences)
 const pool=poolIndex(map),solid=buildingIndex(map.buildings),hit=buildingIndex(fences)
 assert.equal(fences.length,69)
 assert.equal(gardens.plots.length,fences.length)
 for(const t of gardens.plots){
   assert.ok(hit(t.x,t.z,.01))
   assert.ok(!hit(...t.point(0,.965),.456))
   for(let i=0;i<=10;i++){
     const a=t.point(t.w*(i*.1-.5),0)
     const {r,d}=nearRoad(map.roads,...a,q=>!q.walk)
     assert.ok(d-laneWidth(r)*.5>1.28)
     assert.ok(!pool(...a,.26)&&!solid(...a,.234))
     assert.ok(dist(a,t.left)<=t.w+.001)
   }
 }
})
