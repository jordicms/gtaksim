import * as T from 'three'
import {Batch,Surface,masonry} from './art.js'
import {sidePoint} from './desert.js'
import {lotsOf} from './viario/lots.js'

// World-space asphalt with road markings from signed distance and chainage.
// The village streets have no central paint. The two tracks of the Bartolo
// switch to concrete where mapped. Road markings never float above the bed.
function passMaterial(source,profile){
 const mat=source.clone()
 const {kind,half,rural}=profile
 const highway=kind==='desert',edge=highway,viejo=kind==='refugi',town=!rural
 mat.customProgramCacheKey=()=> 'hill-'+kind
 mat.onBeforeCompile=shader=>{
   source.onBeforeCompile(shader)
   shader.vertexShader='attribute vec4 roadData; varying vec4 roadM;\n'+shader.vertexShader.replace(
     '#include <begin_vertex>','#include <begin_vertex>\n roadM=roadData;')
   shader.fragmentShader='varying vec4 roadM;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float metres=(lateral-.5)*${(half*2).toFixed(2)};
     float widthM=max(.002,.58*fwidth(metres));
     float edgeM=abs(metres);
     float stone=texture2D(map,vMapUv*1.63).r;
     float dust=texture2D(map,vMapUv*.54).r;
     float sideM=metres<0. ? roadM.y : roadM.z;
     float grit=smoothstep(${(half-.16).toFixed(2)},${(half+.29).toFixed(2)},edgeM+(stone-.1)*1.3+(chips-.1)*.84);
     vec3 gravel=mix(vec3(.146,.109,.066),vec3(.61,.51,.346),clamp(dust*2.7+stone*1.85+chips-.21,0.,1.));
     diffuseColor.rgb=mix(diffuseColor.rgb,gravel*(.64+2.6*chips),grit);
     ${viejo?`
       // Creuetes: asfalto claro y gastado, con gravilla suelta y sin rayas.
       vec3 gastado=mix(vec3(.37,.345,.3),gravel,.35)*(.78+.6*dust+.5*chips);
       diffuseColor.rgb=mix(diffuseColor.rgb,gastado,(.62+.3*smoothstep(.1,.5,dust))*(1.-grit));
     `:''}
     ${kind==='bartolo'?`
       float joint=1.-smoothstep(.011,.022+widthM,abs(fract(roadM.x*.29)-.5));
       float wash=.82+.73*stone+chips*.84-.15*joint;
       vec3 concreteTint=vec3(.33,.282,.213)*wash;
       diffuseColor.rgb=mix(diffuseColor.rgb*(1.09+.64*dust),concreteTint,roadM.w*(1.-grit));
     `:''}
     ${town?`
       float blockM=abs(fract(roadM.x*1.81)-.5);
       float walkM=edgeM-${half.toFixed(2)};
       float curb=1.-smoothstep(.073,.092+widthM,abs(walkM-.085));
       float groove=min(blockM,abs(fract((walkM-.17)*2.5)-.5));
       float mortar=(1.-smoothstep(.012,.035+widthM,groove))*(1.-smoothstep(.05,.3,widthM));
       vec3 slab=mix(vec3(.393,.327,.258),vec3(.57,.53,.44),curb)*(.71+chips*1.44+.38*dust);
       slab*=1.-.26*mortar;
       diffuseColor.rgb=mix(diffuseColor.rgb,slab,smoothstep(-.012,.045+widthM,walkM)*sideM);
     `:''}
     ${edge?`
       float lineSide=1.-smoothstep(.061-widthM,.061+widthM,abs(edgeM-${(half-(highway?.32:.16)).toFixed(2)}));
       float marking=lineSide*sideM;
       ${highway?`
         float centre=1.-smoothstep(.066-widthM,.066+widthM,edgeM);
         float turn=abs(mod(roadM.x+2.,8.)-4.);
         float fadeM=max(.03,fwidth(roadM.x)*.55);
         float dashes=1.-smoothstep(1.86-fadeM,1.86+fadeM,turn);
         marking=max(marking,centre*mix(dashes,1.,roadM.w));
       `:''}
       marking*=1.-smoothstep(.075,.38,widthM);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.816,.792,.705),marking*clamp(.65+chips*2.,0.,1.));
     `:''}
   `)
 }
 return mat
}

// Use the normal two triangles for the carriageway, exactly as in cut().
// Only the short links meeting an earlier road need a finer draped mesh.
// `omite(i)`: tramos que ya dibuja un lote con su ancho medido.
export function passGeometry(profile,height,start,end,omite){
 const {points,half,kind,span}=profile
 const p=[],uv=[],data=[],indices=[]
 function station(a,b,t,d,fine){
   const pa=sidePoint(a,d),pb=sidePoint(b,d)
   const mix=(x,y)=>x+(y-x)*t
   const x=mix(pa[0],pb[0]),z=mix(pa[2],pb[2])
   let y=mix(pa[1],pb[1])
   if(fine){
     const weight=profile.blend(x,z)
     // Carry the adjacent road through the junction, slightly above the
     // terminating strip. The outermost vertices still tuck into the soil.
     if(Math.abs(d)<=half)y=height(x,z)-.014*(1-weight)
     else if(weight<1)y=Math.min(y,height(x,z)-.27)
   }
   const across=d===span?mix(a.right,b.right):d===-span?-mix(a.left,b.left):d
   const gap=key=>T.MathUtils.smoothstep(mix(a[key],b[key]),.24,2.38)
   const left=gap('leftGap'),right=gap('rightGap')
   if(!profile.rural&&Math.abs(d)>half){
     const weight=d<0?left:right
     const sidewalk=height(x,z)+.087*weight-.063*(1-weight)
     y=sidewalk-(Math.abs(d)===span?.37:0)
   }
   p.push(x,y,z)
   uv.push(0,.5+across/(half*2))
   const monastery=x> -4694&&x< -4565&&z>750&&z<840
   const solid=kind==='desert'?(monastery?1:T.MathUtils.smoothstep(Math.abs(mix(a.bank,b.bank)),.012,.025)):mix(+a.concrete,+b.concrete)
   data.push(mix(a.s,b.s),left,right,solid)
 }
 let base=-1
 for(let i=start;i<end;i++){
   if(omite?.(i)){base=-1;continue}
   const a=points[i],b=points[i+1]
   const fine=profile.seam(a.x,a.z)||profile.seam(b.x,b.z)||
     profile.offsets.some(d=>profile.seam(a.x+d*a.nx,a.z+d*a.nz)||profile.seam(b.x+d*b.nx,b.z+d*b.nz))
   const layers=fine?12:1,across=fine?20:1
   const columns=across+(profile.rural?3:7)
   const row=t=>{
     station(a,b,t,-span,fine)
     if(!profile.rural){
       station(a,b,t,.16-span,fine)
       station(a,b,t,-half-.074,fine)
     }
     for(let j=0;j<=across;j++)station(a,b,t,half*(2*j/across-1),fine)
     if(!profile.rural){
       station(a,b,t,half+.074,fine)
       station(a,b,t,span-.16,fine)
     }
     station(a,b,t,span,fine)
   }
   if(fine||base<0){base=p.length/3;row(0)}
   for(let v=1;v<=layers;v++){
     row(v/layers)
     for(let k=base;k<base+columns-1;k++)indices.push(k,k+columns+1,k+columns,k,k+1,k+columns+1)
     base+=columns
   }
   if(fine)base=-1
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('roadData',new T.Float32BufferAttribute(data,4))
 g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(p.length).fill(1),3))
 g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere()
 return g
}

function roadside(profile,batch,walls){
 const {points,edges,kind}=profile
 const protectedSide=new Set()
 for(const {a,b,type,k,sign,start,end} of edges){
   protectedSide.add(k*2+(sign>0?1:0))
   const dx=b[0]-a[0],dz=b[2]-a[2],dy=b[1]-a[1]
   const l=Math.hypot(dx,dz),len=Math.hypot(l,dy)
   const yaw=-Math.atan2(dz,dx),slope=Math.atan2(dy,l)
   const bar=(c,y,h,d)=>batch.block(c,(a[0]+b[0])/2,(a[1]+b[1])/2+y,(a[2]+b[2])/2,len+.052,h,d,yaw,0,slope)
   if(type==='rail'){
     bar('#858f91',.736,.268,.126)
     bar('#ced1c8',.865,.052,.171)
     bar('#adb6b7',.664,.052,.179)
     for(const pt of end?[a,b]:[a])batch.block('#757e80',pt[0],pt[1]+.26,pt[2],.109,1.13,.14,yaw)
     if(k%4===0||start||end){
       batch.block('#25282c',a[0],a[1]+.91,a[2],.129,.18,.18,yaw)
       batch.block('#ffbd4b',a[0],a[1]+.92,a[2],.142,.1,.129,yaw)
     }
   }else{
     const h=type==='stone'?1.31:.7
     const offset=(v,s,dy)=>[v[0]-dz/l*s,v[1]+dy,v[2]+dx/l*s]
     const index=Math.floor(k/80)
     if(!walls.has(index))walls.set(index,new Surface())
     const block=walls.get(index)
     for(const d of [-.18,.18]){
       block.quad(offset(a,d,-.5),offset(b,d,-.5),offset(b,d,h),offset(a,d,h),'#b2b1a2',len/2,h*.85)
     }
     for(const v of [a,b])if(v===a?start:end)block.quad(offset(v,-.18,-.5),offset(v,.18,-.5),offset(v,.18,h),offset(v,-.18,h),'#d0cbbb',.17,h*.85)
     bar(type==='garden'?'#d7c3a9':'#b49f83',h,.118,.433)
     if(type==='garden'){
       for(const y of [.83,1.58])bar('#394342',y,.061,.079)
       const n=Math.ceil(l/.21)
       for(let j=0;j<n;j++){
         const t=j/n
         batch.block('#344641',a[0]+t*dx,a[1]+1.19+t*dy,a[2]+t*dz,.033,.867,.033,yaw)
       }
       for(const v of [a,b])if(v===a?start:end){
         batch.block('#d6b995',v[0],v[1]+.74,v[2],.37,2,.38,yaw)
         batch.block('#e5d6bf',v[0],v[1]+1.76,v[2],.46,.11,.46,yaw)
       }
     }
   }
 }
 if(kind!=='desert')return
 for(let i=7;i<points.length-1;i+=14){
   const a=points[i]
   if(!profile.clear(a))continue
   for(const sign of [-1,1]){
     if(protectedSide.has(i*2+(sign>0?1:0)))continue
     const [x,y,z]=sidePoint(a,sign*4.04),yaw=-Math.atan2(a.nz,a.nx)
     batch.block('#e5dfcc',x,y+.38,z,.135,1.28,.115,yaw)
     batch.block('#23272b',x,y+.83,z,.14,.23,.123,yaw)
     batch.block(sign>0?'#ffc135':'#fff5cd',x,y+.84,z,.073,.105,.13,yaw)
   }
 }
}

// Las avenidas de Montornés y Les Palmes que un lote de calles ya dibuja no se repiten
// aquí: la franja queda solo donde ningún lote llega.
export function pasoCubierto(profile,viario){
 if(profile.rural)return
 const trazos=[...profile.route].flatMap(r=>lotsOf(viario).map(l=>l.runs?.get(r.id)).filter(Boolean))
 if(!trazos.length)return
 const dentro=profile.points.map(p=>trazos.some(r=>{const q=r.project(p.x,p.z);return q.d<1.6&&q.s>-.01&&q.s<r.length+.01}))
 return i=>dentro[i]&&dentro[i+1]
}
export function mountainPass(scene,buildings,height,prepare,viario){
 const batch=new Batch(scene,148),stone=masonry()
 for(const profile of height.corridor.profiles){
   const {points}=profile
   const walls=new Map()
   roadside(profile,batch,walls)
   const omite=pasoCubierto(profile,viario)
   let mat
   for(let start=0;start<points.length-1;start+=80){
     const end=Math.min(start+80,points.length-1)
     const g=passGeometry(profile,height,start,end,omite)
     if(!g.index.count)continue
     const m=new T.Mesh(g,null)
     prepare(m)
     mat??=passMaterial(m.material,profile)
     m.material=mat;m.receiveShadow=true
     scene.add(m);buildings.push(m)
   }
   for(const wall of walls.values()){
     const m=wall.flush(scene,stone,true)
     m.geometry.computeBoundingSphere();buildings.push(m)
   }
 }
 batch.flush()
}
