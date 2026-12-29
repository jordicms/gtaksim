import {bindProp} from './impactView.js'
import {skyDome} from './sky.js'
import * as T from 'three'
import {random} from './geo.js'
import {maciza,pradera,losaVerde,esVerde} from './flora/seto.js'
import {aprieta} from './posturas.js'
export const {sin,cos,PI}=Math
export const tau=PI*2
export const box=new T.BoxGeometry(),cone=new T.ConeGeometry(1,1,10),tube=new T.CylinderGeometry(1,1,1,12),ball=new T.IcosahedronGeometry(1,1)
// Los arbustos redondos y los setos recortados, con hojas en vez de color liso.
export const matojo=maciza(ball,'Matojo',true),seto=maciza(box,'Seto macizo'),hierba=pradera(box)
const triangle=new T.Shape()
triangle.moveTo(-.5,0);triangle.lineTo(.5,0);triangle.lineTo(0,1);triangle.lineTo(-.5,0)
export const gable=new T.ExtrudeGeometry(triangle,{depth:.052,bevelEnabled:false})
export function texture(draw,w=512,h=w,suelta=true){
  function paint(){
    const c=document.createElement('canvas');c.width=w;c.height=h
    draw(c.getContext('2d'),w,h);return c
  }
  const t=new T.CanvasTexture(paint());t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
  if(suelta&&w*h>=lentPixels){Object.assign(t.userData,{puntos:w*h,medidas:[w,h]});laminas.push(t);lend(t,paint)}
  return t
}
// Una lámina grande ocupa lo mismo en su lienzo que en la gráfica. Tras subirla
// se suelta el lienzo. Si hay que volver a subirla (contexto perdido), se pinta
// otra vez: draw debe dar siempre el mismo dibujo, con su azar dentro.
// Quien siga pintando en su lienzo (el cuadro del avión) pide que no se suelte.
export const lentPixels=384*256
// Las que se sueltan, para apretarlas luego en la gráfica (prensa.js).
export const laminas=[]
function lend(t,paint){
  let sheet=t.source.data
  Object.defineProperty(t.source,'data',{configurable:true,enumerable:true,
    get:()=>sheet??=paint(),set(v){sheet=v}})
  t.onUpdate=()=>{if(sheet)sheet.width=sheet.height=1;sheet=null}
}
export function grain(base,amount){
  return texture((c,w,h)=>{
    const rng=random()
    c.fillStyle=base;c.fillRect(0,0,w,h)
    const img=c.getImageData(0,0,w,h),a=img.data
    for(let i=0;i<a.length;i+=4){
      const offset=amount*(rng()+rng()-1)
      for(let j=0;j<3;j++)a[i+j]+=offset
    }
    c.putImageData(img,0,0)
    for(let i=0;i<5000;i++){
      c.fillStyle=rng()>.5?'#0000001a':'#ffffff21'
      c.fillRect(rng()*w,rng()*h,1+rng()*2,rng()*2)
    }
  })
}
export function masonry(){
  return texture((c,w,h)=>{
    const rng=random(8)
    c.fillStyle='#aa8967';c.fillRect(0,0,w,h)
    for(let y=0;y<h;y+=32)for(let x=-42;x<w;){
      const width=30+Math.round(rng()*60)
      c.fillStyle='hsl('+(30+rng()*8)+' 35% '+(52+rng()*22)+'%)'
      c.fillRect(x,y,width-2,30);c.fillStyle='#ffffff35';c.fillRect(x,y,width,2);x+=width
    }
  })
}
// Las posturas y los colores de una misma forma, seguidos y sin un objeto por pieza.
class Piezas{
  length=0;m=new Float64Array(64);c=new Float32Array(12)
  pon(elements,color){
    const n=this.length++
    if(n*16===this.m.length){
      const m=new Float64Array(n*32),c=new Float32Array(n*6)
      m.set(this.m);c.set(this.c);this.m=m;this.c=c
    }
    const {r,g,b}=tono(color)
    this.m.set(elements,n*16);this.c[n*3]=r;this.c[n*3+1]=g;this.c[n*3+2]=b
  }
  *[Symbol.iterator](){for(let i=0;i<this.length;i++)yield [new T.Matrix4().fromArray(this.m,i*16),new T.Color().fromArray(this.c,i*3)]}
}
export class Batch {
  constructor(scene,size=320){this.size=size;this.scene=scene;this.list=new Map();this.tmp=new T.Object3D()}
  add(shape,color,x,y,z,w,h,d,ry=0,rx=0,rz=0){
    if(shape===ball&&h>.25&&esVerde(color))shape=matojo
    else if(shape===box&&losaVerde(w,h,d,color))shape=hierba
    if(shape.userData.crown)this.add(shape.userData.crown,0xffffff,x,y,z,w,h,d,ry,rx,rz)
    const key=[shape.id,Math.floor(x/this.size),Math.floor(z/this.size)].join('/')
    if(!this.list.has(key))this.list.set(key,{shape,items:new Piezas()})
    const t=this.tmp;t.position.set(x,y,z);t.scale.set(w,h,d);t.rotation.set(rx,ry,rz,'YXZ');t.updateMatrix()
    this.list.get(key).items.pon(t.matrix.elements,color)
  }
  block(...a){this.add(box,...a)}
  // Con la postura ya hecha, cuando la forma tiene más de un giro.
  matriz(shape,color,m){
    const e=m.elements,key=[shape.id,Math.floor(e[12]/this.size),Math.floor(e[14]/this.size)].join('/')
    if(!this.list.has(key))this.list.set(key,{shape,items:new Piezas()})
    this.list.get(key).items.pon(e,color)
  }
  flush(){
    const mat=new T.MeshLambertMaterial({side:T.DoubleSide})
    const tinted=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
    const moving=tinted.clone()
    const breeze={value:0}
    moving.userData.breeze=breeze
    moving.onBeforeCompile=shader=>{
      shader.uniforms.windTime=breeze
      shader.vertexShader="uniform float windTime;\n"+shader.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase=instanceMatrix[3].x*.22+instanceMatrix[3].z*.14;
        transformed.y+=.0048*position.x*position.x*sin(phase+windTime*1.67+position.x*.79);
      `)
    }
    for(const {shape,items} of this.list.values()){
      const mesh=new T.InstancedMesh(shape,shape.userData.finishMaterial||(shape.userData.sway?moving:shape.hasAttribute("color")?tinted:mat),items.length)
      const n=items.length
      mesh.instanceMatrix.array.set(items.m.subarray(0,n*16))
      mesh.instanceColor=new T.InstancedBufferAttribute(items.c.slice(0,n*3),3)
      aprieta(mesh.instanceMatrix);aprieta(mesh.instanceColor)
      if(shape.userData.furniture)for(let i=0;i<n;i++)bindProp(mesh,i,this.tmp.matrix.fromArray(items.m,i*16),shape.userData.furniture)
      mesh.userData.detail=this.size<100;mesh.castShadow=mesh.receiveShadow=!shape.userData.contact;this.scene.add(mesh)
    }
    this.list.clear()
  }
}
// Las caras repiten unos cientos de colores: cada uno se lee una sola vez.
const tonos=new Map()
export function tono(c){
  if(typeof c!=='string')return new T.Color(c)
  let t=tonos.get(c)
  if(!t){
    if(tonos.size>4000)tonos.clear()
    tonos.set(c,t=new T.Color(c))
  }
  return t
}
export class Surface{
  p=[];uv=[];colors=[]
  get vacia(){return !this.p.length}
  tri(a,b,c,shade,uv){
    if(uv)this.cara(a,b,c,tono(shade),uv[0][0],uv[0][1],uv[1][0],uv[1][1],uv[2][0],uv[2][1])
    else this.cara(a,b,c,tono(shade),0,0,1,0,1,1)
  }
  quad(a,b,c,d,shade,w=1,h=1,v=0){
    const t=tono(shade)
    this.cara(a,b,c,t,0,v,w,v,w,v+h)
    this.cara(a,c,d,t,0,v,w,v+h,0,v+h)
  }
  cara(a,b,c,{r,g,b:z},u0,v0,u1,v1,u2,v2){
    this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2])
    this.colors.push(r,g,z,r,g,z,r,g,z)
    this.uv.push(u0,v0,u1,v1,u2,v2)
  }
  geometry(){
    const g=new T.BufferGeometry()
    for(const [name,arr,size] of [['position',this.p,3],['uv',this.uv,2],['color',this.colors,3]])g.setAttribute(name,new T.Float32BufferAttribute(arr,size))
    g.computeVertexNormals();return g
  }
  flush(scene,map=null,cast=false,unlit=false){
    if(this.vacia)return
    const Mat=unlit?T.MeshBasicMaterial:T.MeshLambertMaterial
    const mesh=new T.Mesh(this.geometry(),new Mat({map,vertexColors:true,side:T.DoubleSide}))
    mesh.receiveShadow=true;mesh.castShadow=cast;scene.add(mesh);return mesh
  }
}
// Painted walls use the same light and shadows as their neighbours. A single
// sheet keeps the brush strokes readable without adding hundreds of objects.
export function painting(scene,draw,[x,z,angle],y,w,h,pixels){
  const map=texture(draw,pixels,Math.max(96,Math.round(pixels*h/w)))
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map}))
  mesh.position.set(x,y,z);mesh.rotation.y=angle
  mesh.receiveShadow=true
  scene.add(mesh)
}
export const sceneSigns=new WeakMap()
// Un rótulo se lee derecho por las dos caras: el reverso repite los cuatro vértices con la
// imagen girada. Con una sola cara doble, desde detrás se leía al revés.
export function dosCaras(w,h){
  const g=new T.PlaneGeometry(w,h),{position,normal,uv}=g.attributes,doble=(a,f)=>new T.Float32BufferAttribute([...a.array,...a.array.map(f)],a.itemSize)
  g.setAttribute('position',doble(position,v=>v));g.setAttribute('normal',doble(normal,v=>-v));g.setAttribute('uv',doble(uv,(v,i)=>i%2?v:1-v))
  g.setIndex([0,2,1,2,3,1,4,5,6,6,5,7])
  // Ocupa lo mismo que con una cara: así las listas de lo que tapa cada calle lo reconocen.
  g.userData.puntos=6
  return g
}
export function label(scene,value,x,y,z,angle,w,h,bg='#15474a',fg='#ffffff'){
  const paint=()=>texture((c,a,b)=>{
    c.fillStyle=bg;c.fillRect(0,0,a,b);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
    c.font='bold 78px Arial';c.fillText(value,a/2,b/2+4,a*.89)
  },512,128)
  const signs=sceneSigns.get(scene)
  const mesh=new T.Mesh(dosCaras(w,h),new T.MeshBasicMaterial({map:signs?null:paint()}))
  if(signs)signs.add(mesh,JSON.stringify([value,bg,fg]),paint)
  mesh.position.set(x,y,z);mesh.rotation.y=angle;scene.add(mesh)
}
export function sky(scene,rng,tiles,soil){
  const dome=skyDome(soil)
  dome.renderOrder=-10;scene.add(dome)
  if(!tiles)for(let k=0;k<3;k++){
    const land=new Surface()
    let last
    for(let i=0;i<=240;i++){
      const a=i/240*4.3-3.85,r=2600-k*400
      const x=sin(a)*r,z=-cos(a)*r
      const height=(.4+.6*Math.sin(i*.048)**2)*(365+93*sin(i*.27+k)+rng()*65)*(1-k*.19)*(1-Math.max(0,a*2))
      const top=[x,height,z],base=[x,-90,z]
      if(last)land.quad(last.base,base,top,last.top,['#99afbc','#729aaa','#628988'][k])
      last={base,top}
    }
    const mesh=land.flush(scene,null,false,true);mesh.userData.base=mesh.material.color.clone();mesh.material.fog=false;mesh.renderOrder=-5
    dome.userData.ridges??=[];dome.userData.ridges.push(mesh)
  }
  return dome
}

// A soft, instanced ground contact for objects that are smaller than a shadow texel.
export function contactPatch(){
 const g=new T.PlaneGeometry(1,1).rotateX(-PI/2)
 g.userData.finishMaterial=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:`varying vec2 p;
   void main(){
     p=uv*2.-1.;
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,
   fragmentShader:`varying vec2 p;
   void main(){
     float a=max(0.,1.-dot(p,p));
     gl_FragColor=vec4(.046,.032,.024,.44*a*a);
   }`
 })
 g.userData.contact=true
 return g
}
