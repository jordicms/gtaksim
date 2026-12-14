import {landscape} from './terrain.js'
import {woodland} from './forest.js'
import {inPromenade} from './heliopolis.js'
import {core} from './town.js'
import {onSummit,desertSigns} from './visits.js'
import * as T from 'three'
import {Batch,box,tube,ball,Surface} from './art.js'
import {dist,random,collides,segment} from './geo.js'
import {SIZE} from './stream.js'
const green={lawn:'#83974f',patio:'#c9b392',wood:'#557246',forest:'#5a754b',orchard:'#819052',grass:'#91ad63',grassland:'#9ca467',garden:'#94a95c',farmland:'#bdac76',scrub:'#8b945d',park:'#84a263',pitch:'#619879',playground:'#bd936f',water:'#549caa',bare_rock:'#9e8d77',scree:'#a99e8d',wetland:'#819f88',construction:'#bb926e',allotments:'#a39d60',dog_park:'#91a363'}
const dry=['#b6ac8a','#b8ae8a','#b5a988','#b9ac86']
const manual=(x,z)=>inPromenade(x,z)||core(x,z)||x< -5280&&onSummit(x,z)||z>396&&z<1045&&x>-212&&x<-118||z<150&&z>-1670&&x>-76&&x<10
function terrainFog(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',`
   float haze=smoothstep(83.,445.,vFogDepth);
   vec3 hillTint=fogColor*vec3(.53,.69,.78);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,hillTint,haze*.36);
 `)
}
export function region(map,height,solid,edge,props,soil){
 const trees=woodland(terrainFog)
 const cells=new Map()
 function get(i,j){
  const k=i*10000+j
  if(!cells.has(k))cells.set(k,{zones:[],lines:[],features:[],roads:[]})
  return cells.get(k)
 }
 const at=(x,z)=>get(Math.floor(x/SIZE),Math.floor(z/SIZE))
 function cover(p,padding,callback){
  const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
  const x1=Math.min(...xs),x2=Math.max(...xs),z1=Math.min(...zs),z2=Math.max(...zs)
  for(let i=Math.max(-36,Math.floor((x1-padding)/SIZE));i<=Math.min(10,Math.floor((x2+padding)/SIZE));i++)
  for(let j=Math.max(-24,Math.floor((z1-padding)/SIZE));j<=Math.min(32,Math.floor((z2+padding)/SIZE));j++)callback(get(i,j),x1,x2,z1,z2)
 }
 for(const [k,p]of [...(map.surfaces||[]),...(map.yards||[])])if(green[k])cover(p,3,(cell,x1,x2,z1,z2)=>cell.zones.push({p,k,x1,x2,z1,z2,area:(x2-x1)*(z2-z1)+(/lawn|patio/.test(k)?1e10:0)}))
 for(const cell of cells.values())cell.zones.sort((a,b)=>a.area-b.area)
 for(const r of map.roads)for(let i=1;i<r.p.length;i++){
  const a=r.p[i-1],b=r.p[i],w=r.w/2
  cover([a,b],w+3,cell=>cell.roads.push([a,b,w]))
 }
 for(const [k,p]of [...(map.walls||[]),...(map.tracks||[]),...(map.borders||[])])for(let i=1;i<p.length;i++){
  const a=p[i-1],b=p[i],n=Math.ceil(dist(a,b)/7)
  const point=j=>a.map((v,k)=>v+(b[k]-v)*j/n)
  for(let j=0;j<n;j++)at(...point(j+.5)).lines.push([k,point(j),point(j+1)])
 }
 for(const [k,p]of map.features||[])at(...p).features.push([k,p])
 return function build(root,cx,cz){
  const cell=at(cx,cz),rng=random((cx*151+cz*12327)>>>0),b=new Batch(root,1e8)
  const ground=new Surface(),forest=trees(root)
  const detail=new Batch({add(m){m.userData.vegetation='near';root.add(m)}},1e8)
  const foliage=new Batch(root,90)
  let ornaments=0
  function kindAt(x,z){
   return cell.zones.find(q=>q.x1<=x&&q.x2>=x&&q.z1<=z&&q.z2>=z&&collides(q.p,x,z,0))?.k
  }
  const roadAt=(x,z,margin)=>cell.roads.some(([a,b,w])=>segment(x,z,a,b).d<w+margin)
  const pt=(x,z)=>{x=Math.min(x,edge(z)-21);return [x,height(x,z)-.23,z]}
  function tree(x,z,h,k){
   const y=height(x,z)-.25
   const dense=ornaments<32&&props&&k!=='scrub'
   if(dense){
    const usePine=k!=='orchard'&&props.Pino&&(ornaments<16&&rng()<.54||rng()>=.34)
    const kind=usePine?'Pino':k==='orchard'||rng()>.48?'Olivo':'Cipres'
    const size=h*(usePine?1:kind==='Olivo'?.28:.18)
    // Each detailed tree has a lower-cost replacement in the same sector.
    detail.add(props[kind],0xffffff,x,y,z,size*.94,size,size*.94,rng()*6)
    ornaments++
   }
   forest.add(x,y,z,h,k,dense)
  }
  for(let z=cz;z<cz+SIZE;z+=6){
   const right=Math.min(cx+SIZE,Math.max(edge(z),edge(z+6))-21)
   for(let x=cx;x<right;x+=6){
    const u=x+3,v=z+3,alt=height(u,v),k=kindAt(u,v)||(alt>127&&u<-1760?(Math.sin(u*.023)+Math.cos(v*.024)+Math.sin((u+v)*.039)>-.49?'forest':'scrub'):null)
    let color=green[k]||(height(u,v)>105?'#869061':dry[Math.floor(rng()*4)])
    if(cell.zones.length||alt>105)color=alt>105?'#788351':'#b8ac88'
    // Bisect shared edges by their midpoint, including at a sector boundary.
    const corridor=height.corridor
    if(corridor&&corridor.distance(u,v)<14){
      const center=pt(u,v)
      const corners=[[x,z],[x,z+6],[x+6,z+6],[x+6,z]]
      for(let j=0;j<4;j++){
        const a=corners[j],c=corners[(j+1)%4]
        const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2
        if(corridor.distance(mx,mz)<11){
          const mid=pt(mx,mz)
          ground.tri(center,pt(...a),mid,color)
          ground.tri(center,mid,pt(...c),color)
        }else ground.tri(center,pt(...a),pt(...c),color)
      }
    }else ground.quad(pt(x,z),pt(x,z+6),pt(x+6,z+6),pt(x+6,z),color)
    if(manual(u,v)||desertSigns(u,v)||u>edge(v)-27)continue
    if(!k){
     if(props&&ornaments<21&&rng()<.066&&(alt>19||u< -280||v>1750)&&!solid(u,v,1.9)&&!roadAt(u,v,3)&&solid(u,v,13)){
      const plant=rng()>.3?'Olivo':'Cipres',scale=.82+rng()*.52
      foliage.add(props[plant],0xffffff,u,alt-.24,v,scale,scale,scale,rng()*6)
      ornaments++
     }
     continue
    }
    const density={lawn:.14,patio:.05,forest:.21,wood:.45,orchard:.56,garden:.11,park:.22,scrub:.13,grass:.023}[k]
    if(!density||rng()>density)continue
    const tx=u+(k==='orchard'?0:rng()*4-2),tz=v+(k==='orchard'?0:rng()*4-2)
    if(solid(tx,tz,1.4)||roadAt(tx,tz,1.8)||desertSigns(tx,tz))continue
    if(k==='lawn'||k==='patio'){
     if(ornaments<26){
      const shape=rng()>.4?props.Cipres:props.Olivo
      const scale=.97+rng()*.49
      foliage.add(shape,0xffffff,tx,height(tx,tz)-.19,tz,scale,scale,scale,rng()*6)
      ornaments++
     }
     continue
    }
    if(k==='forest'||k==='wood'||k==='scrub'){
     const angle=tx*2.15+tz*3.4
     const ox=tx+Math.cos(angle)*2.1,oz=tz+Math.sin(angle)*2.1
     if(!roadAt(ox,oz,.8)&&!solid(ox,oz,.75))forest.add(ox,height(ox,oz)-.18,oz,1.15+.56*Math.sin(ox*5),'scrub',false)
    }
    tree(tx,tz,k==='orchard'?3.76:k==='scrub'?1.5+rng():4.5+rng()*4.6,k)
   }
  }
  for(const [k,a,d] of cell.lines){
   const w=dist(a,d)
   if(w<.1)continue
   const x=(a[0]+d[0])*.5,z=(a[1]+d[1])*.5,angle=-Math.atan2(d[1]-a[1],d[0]-a[0])
   const y=height(x,z),grade=Math.atan2(height(...d)-height(...a),w),len=w/Math.cos(grade)
   const bar=(c,h,v,t,offset=0)=>b.block(c,x+Math.sin(angle)*offset,y+h,z+Math.cos(angle)*offset,len+.026,v,t,angle,0,grade)
   if(k==='rail'){
    bar('#756e6b',-.05,.17,3.8)
    for(const s of [-1,1])bar('#b5b4ac',.07,.15,.12,s*.73)
   }else if(k==='river')bar('#a59478',-.131,.08,4.7)
   else if(!manual(x,z)&&!roadAt(x,z,-.75)){
    if(k==='gardenEdge'||k==='patioEdge'){
     const garden=k==='gardenEdge'
     bar(garden?'#f3e6ce':'#c6a188',.23,.84,.21)
     bar('#e9d8bd',.69,.105,.27)
     if(garden){
      bar('#4c7036',1.03,.86,.54)
      for(let j=0;j<w;j+=1.17){
       const t=(j+.26)/w
       foliage.add(props.Seto,'#849b5e',a[0]+t*(d[0]-a[0]),height(...a)+1.08+j*Math.tan(grade),a[1]+t*(d[1]-a[1]),.93,.55,.73,angle)
      }
     }else{
      for(const h of [.84,1.18])bar('#455656',h,.046,.069)
      b.block('#e5d6be',a[0],height(...a)+.55,a[1],.32,1.37,.32)
     }
    }
    else if(k==='hedge')bar('#58723c',.68,1.68,.64)
    else if(k==='guard_rail'){bar('#abb0ae',.71,.26,.12);b.block('#7d8282',x,y+.32,z,.11,.73,.11)}
    else{
     const fence=k==='fence',h=fence?.46:1.28
     bar('#d5bda0',h*.5-.11,h+.22,.235);bar('#f0e2cd',h,.096,.31)
     if(fence){
      for(const v of [.67,1.41])bar('#465359',v,.063,.071)
      for(let j=0;j<w;j+=.52)b.block('#364549',a[0]+(d[0]-a[0])*j/w,height(...a)+.95+j*Math.tan(grade),a[1]+(d[1]-a[1])*j/w,.04,.94,.04)
     }
    }
   }
  }
  for(const [k,[x,z]]of cell.features){
   const y=height(x,z)
   if(manual(x,z)||solid(x,z,.12)||roadAt(x,z,-.57))continue
   const rod=(c,h,w)=>b.add(tube,c,x,y+h*.5,z,w,h,w)
   if(k==='tree')tree(x,z,6+rng()*2)
   if(k==='bench')b.add(props.Banco,0xffffff,x,y,z,1,1,1)
   if(k==='bollard')b.add(props.Bolardo,'#444d52',x,y,z,.08,.83,.08)
   if(k==='waste_basket')b.add(props.Papelera,0xffffff,x,y,z,1,1,1)
   if(k==='drinking_water')rod('#637675',.94,.17)
   if(k==='bus_stop'||k==='traffic_signals'||k==='street_lamp'){
    const h=k==='street_lamp'?4.7:2.79
    rod('#45505a',h,.061)
    if(k==='street_lamp')b.add(ball,'#fff6dc',x,y+h,z,.27,.25,.27)
    else if(k==='bus_stop'){
     b.block('#25618b',x,y+h,z,.64,.65,.14)
     b.block('#fff4da',x,y+h,z+.078,.42,.29,.012)
    }else{
     b.block('#1e3536',x,y+h,z,.31,.89,.24)
     for(const i of [-1,0,1])b.add(tube,['#578a54','#9b7444','#ad5247'][i+1],x,y+h+.265*i,z+.12,.097,.06,.097,0,Math.PI/2)
    }
   }
  }
  forest.flush();detail.flush()
  foliage.flush();b.flush()
  ground.paint=(root,grain)=>{
   const m=ground.flush(root,grain)
   m.material.onBeforeCompile=shader=>landscape(shader,soil)
   const {position,uv,color}=m.geometry.attributes
   for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/4,position.getZ(i)/4)
   if(!cell.zones.length)return
   // Two metres of shared bleed around each sector preserve the edges of
   // polygons across sector borders. Draw large areas first and gardens last.
   const canvas=document.createElement('canvas')
   canvas.width=canvas.height=256
   const ctx=canvas.getContext('2d')
   const scale=256/(SIZE+4)
   ctx.setTransform(scale,0,0,scale,(-cx+2)*scale,(-cz+2)*scale)
   for(let j=cell.zones.length-1;j>=0;j--){
    const {p,k}=cell.zones[j]
    ctx.fillStyle=green[k];ctx.beginPath()
    for(const [x,z] of p)ctx.lineTo(x,z)
    ctx.closePath();ctx.fill()
   }
   const cover=new T.CanvasTexture(canvas)
   cover.colorSpace=T.SRGBColorSpace;cover.flipY=false
   m.material.userData.cover=cover
   m.material.onBeforeCompile=shader=>{
     landscape(shader,soil)
     shader.uniforms.parcels={value:cover}
     shader.uniforms.origin={value:new T.Vector2(cx-2,cz-2)}
     shader.fragmentShader='uniform sampler2D parcels; uniform vec2 origin;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
       #include <color_fragment>
       vec4 tint=texture2D(parcels,(vMapUv*4.-origin)/${(SIZE+4).toFixed(1)});
       float variation=texture2D(map,vMapUv*.094).r;
       diffuseColor.rgb=mix(diffuseColor.rgb,tint.rgb*sampledDiffuseColor.rgb,tint.a)*(.80+.27*variation);
     `)
   }
  }
  return ground
 }
}
