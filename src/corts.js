import * as T from 'three'
import {box,tube,ball,Surface} from './art.js'
import {waterFeature} from './castello.js'
import {random} from './geo.js'

const stone='#c6b6a4',rim='#e5dbc6',blue='#235991',red='#aa3b34',deck='#e8b779',iron='#35454a',cream='#f8efd6'

// The two sets of jets share a single draw and the renderer's existing
// clock. A static frustum bound includes the whole rise of the spray.
export function spray(scene,breezes,sources){
 const rng=random(129)
 const positions=[],velocity=[]
 for(const [x,y,z,h] of sources)for(let i=0;i<58;i++){
   const a=rng()*Math.PI*2,r=.16+rng()*.16
   positions.push(x,y,z)
   velocity.push(Math.cos(a)*r,Math.sin(a)*r,h*(.78+.22*rng()),rng())
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('jet',new T.Float32BufferAttribute(velocity,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=2
 const clock={value:0}
 breezes.push(clock)
 const mat=new T.PointsMaterial({color:'#efffff',transparent:true,opacity:.81,depthWrite:false,size:.068})
 mat.onBeforeCompile=shader=>{
   shader.uniforms.seconds=clock
   shader.vertexShader='uniform float seconds;\nattribute vec4 jet;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     float t=fract(seconds*(1.72-.33*jet.z)+jet.w);
     vec3 transformed=position;
     transformed.xz+=jet.xy*t*t;
     transformed.y+=4.*t*(1.-t)*jet.z*(.89+.11*sin(seconds*2.+position.z));
   `)
   shader.fragmentShader=shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
     #include <clipping_planes_fragment>
     if (length(gl_PointCoord-.5)>.49) discard;
   `)
 }
 scene.add(new T.Points(g,mat))
}

export function plazaFountain({scene,breezes,height,batch},origin){
 const levels=[.606,.337],base=height(origin[0],origin[1])
 const pt=(u,v)=>{
   const [a,b,c,d]=waterFeature
   return a.map((n,k)=>(n+(b[k]-n)*u)*(1-v)+(d[k]+(c[k]-d[k])*u)*v)
 }
 const wet=new Surface(),jets=[]
 const border=(a,b,y)=>{
   const x=(b[0]+a[0])*.5,z=(b[1]+a[1])*.5
   const len=Math.hypot(b[0]-a[0],b[1]-a[1])
   const rot=-Math.atan2(b[1]-a[1],b[0]-a[0])
   const lo=Math.min(height(...a),height(...b))-.21
   batch.block(stone,x,(y+lo)/2,z,len+.19,y-lo,.255,rot)
   batch.block(rim,x,y+.05,z,len+.31,.103,.341,rot)
 }
 for(let i=0;i<2;i++){
   const a=i/2,b=a+.5,y=base+levels[i]
   const top=(u,v)=>{const [x,z]=pt(u,v);return [x,y,z]}
   wet.quad(top(0,a),top(0,b),top(1,b),top(1,a),i?'#4b9fa6':'#65adb1')
   for(const k of [0,1])border(pt(k,a),pt(k,b),y+.08)
   border(pt(0,i),pt(1,i),y+.08)
   for(let j=0;j<5;j++){
     const v=a+.06+j*.093
     const [x,z]=pt(.5,v)
     const h=.68+.69*Math.sin(Math.PI*(j+.5)/5)
     batch.add(tube,'#dbf7eb',x,y+.016,z,.22,.036,.191)
     batch.add(tube,'#91dbe0',x,y+.041,z,.136,.043,.125)
     batch.add(tube,'#bde6e7',x,y+h*.254,z,.032,h*.52,.032)
     jets.push([x,y+.023,z,h])
   }
 }
 border(pt(0,.5),pt(1,.5),base+.557)
 for(const u of [.25,.5,.75]){
   const [x,z]=pt(u,.52)
   batch.add(ball,'#d7f0e9',x,base+.355,z,.62,.041,.197)
 }
 const finish=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:63,specular:'#7fbaca'})
 const surface=new T.Mesh(wet.geometry(),finish)
 surface.receiveShadow=true;scene.add(surface)
 spray(scene,breezes,jets)
}

// Small playground boat, open bridge and two shorter rides. The hull,
// ladders, slide and railings are solid parts in the park's local frame.
export function playground({local},p,type,{lever=red,coil='#84958c',chute='#bebfba',rail=red}={}){
 const b=(...args)=>local(p,box,...args)
 const t=(...args)=>local(p,tube,...args)
 const s=(...args)=>local(p,ball,...args)
 if(type==='spring'){
   for(let j=0;j<5;j++)t(j%2?iron:coil,0,0,.063+j*.079,j%2?.207:.135,.077,j%2?.207:.135)
   b(lever,0,0,.447,2.13,.185,.437,0,0,-.041)
   for(const k of [-1,1]){
     b(red,k*.948,0,.67-.041*k,.25,.508,.42,0,0,-k*.21)
     b(iron,k*.594,0,.697,.065,.51,.063)
     b(iron,k*.594,0,.958,.089,.065,.65)
   }
   return
 }
 if(type==='swing'){
   for(const k of [-1,1])for(const side of [-1,1])b(k>0?blue:red,k*1.96,side*.389,1.044,.117,2.41,.117,-.01,-side*.35)
   b(deck,0,0,2.24,4.27,.152,.166)
   for(const x of [-.896,.896]){
     for(const side of [-1,1])t(iron,x+side*.299,0,1.39,.016,1.69,.016)
     b(blue,x,0,.546,.671,.083,.392)
     if(x<0)for(const d of [-.169,.169])b(red,x,d,.71,.67,.255,.048)
   }
   return
 }
 if(type==='slide'){
   b(chute,0,0,.89,2.79,.084,.832,0,0,.609)
   for(const k of [-1,1])b(rail,0,k*.46,.991,2.84,.184,.078,0,0,.609)
   b('#aeb5b6',-1.42,0,.118,.63,.089,.894)
   return
 }
 const yellow='#ebbd45'
 b(deck,0,0,1.051,2.82,.169,10.64)
 b(blue,0,0,.329,2.14,.694,11.31)
 for(const k of [-1,1]){
   b(blue,1.416*k,0,.737,.15,.887,10.92)
   b(cream,1.486*k,0,1.03,.04,.098,10.92)
   // Splayed prow and stern. Round brass rings around recessed ports.
   for(const end of [-1,1]){
     b(blue,k*.789,5.963*end,.86,.148,1.35,1.983,k*end*-.74)
     b(red,k*.789,5.963*end,1.493,.158,.135,1.956,k*end*-.74)
     for(const x of [k*.49,k*1.381])b(iron,x,4.853*end,.654,.133,1.5,.137)
   }
   for(let j=-4;j<=4;j+=2){
     t(yellow,1.51*k,j,.623,.223,.071,.223,0,0,Math.PI/2)
     t(iron,1.559*k,j,.623,.166,.064,.166,0,0,Math.PI/2)
   }
   // Cut the opening into the port railing at the top of the slide.
   for(const end of [-1,1]){
     b(red,1.39*k,1.25*end,1.826,.118,.124,2.49)
     for(let j=0;j<5;j++)b(cream,1.39*k,end*(.16+j*.48),1.46,.06,.731,.051)
   }
   for(const end of [-1,1]){
     if(k>0)b(deck,0,end*3.82,1.538,3.38,.184,2.84)
     for(const x of [2.611,5.119])b(iron,1.579*k,x*end,1.788,.134,3.79,.131)
     if(k>0||end>0){
       b(red,1.58*k,3.86*end,2.001,.121,.857,2.42)
       for(const z of [3.18,3.95,4.71])s(cream,1.657*k,end*z,2.012,.063,.149,.149)
     }
     if(k>0)b(red,0,5.14*end,2.004,3.178,.886,.113)
   }
 }
 for(const end of [-1,1]){
   for(let j=0;j<3;j++)b(deck,0,end*(1.71+j*.27),1.202+j*.144,1.363,.143,.27)
   for(const k of [-1,1])b(blue,k*.823,end*3.89,3.718,1.812,.107,3.57,0,0,-.385*k)
 }
 t(iron,0,0,2.68,.105,3.26,.105)
 b(deck,0,0,3.143,1.927,.091,.11)
 for(let j=0;j<5;j++)b(j%2?cream:red,.343,.031,4.09-j*.095,.734-j*.114,.101,.056)
 b(yellow,0,.09,2.482,1.69,1.08,.098)
 for(let i=0;i<5;i++)b(cream,-.745+i*.337,.17,2.49,.129,1.03,.076)
}
