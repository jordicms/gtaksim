import {bindProp} from './impactView.js'
import * as T from 'three'
import {random} from './geo.js'
export const {sin,cos,PI}=Math
export const tau=PI*2
export const box=new T.BoxGeometry(),cone=new T.ConeGeometry(1,1,10),tube=new T.CylinderGeometry(1,1,1,12),ball=new T.IcosahedronGeometry(1,1)
export function texture(draw,w=512,h=w){
  const c=document.createElement('canvas');c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
  return t
}
export function grain(base,amount){
  const rng=random()
  return texture((c,w,h)=>{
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
export function facade(){
  return texture((c,w,h)=>{
    const fill=(color,...r)=>{c.fillStyle=color;c.fillRect(...r)}
    fill('#fffaf2',0,0,w,h)
    for(let i=0;i<2;i++){
      c.save();c.translate(i*256,0)
      const overhang=c.createLinearGradient(0,0,0,103)
      overhang.addColorStop(0,'#42362ba6');overhang.addColorStop(.24,'#59453845');overhang.addColorStop(1,'#755b4300')
      fill(overhang,0,0,256,103)
      fill('#a09483',35,35,186,184)
      fill('#f9faf5',30,29,186,182)
      const g=c.createLinearGradient(0,37,0,210)
      g.addColorStop(0,'#1b3648');g.addColorStop(.65,'#527180');g.addColorStop(1,'#9cc7c9')
      fill(g,38,38,170,165)
      for(let j=0;j<17;j++)fill(j%3?'#1e2c352a':'#ffe6c723',38+j*10,38,4,162)
      fill('#f7f8e727',38,99,170,6)
      fill('#0d1d2b45',38,38,170,17)
      fill('#e8e4d7',119,38,6,165)
      fill('#1e353940',39,38,14,165)
      if(i)for(let y=38;y<110;y+=6)fill('#e1e2d7',38,y,170,5)
      fill('#b4c7bc80',13,144,230,63)
      for(let x=14;x<245;x+=19)fill('#f5f4e7',x,142,3,68)
      fill('#374d53',12,141,232,4);fill('#fefefe',0,208,256,17)
      fill('#a79884',0,225,256,12);fill('#c2b7a3',0,237,256,19)
      c.restore()
    }
  },512,256)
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
export class Batch {
  constructor(scene,size=320){this.size=size;this.scene=scene;this.list=new Map();this.tmp=new T.Object3D()}
  add(shape,color,x,y,z,w,h,d,ry=0,rx=0,rz=0){
    if(shape.userData.crown)this.add(shape.userData.crown,0xffffff,x,y,z,w,h,d,ry,rx,rz)
    const key=[shape.id,Math.floor(x/this.size),Math.floor(z/this.size)].join('/')
    if(!this.list.has(key))this.list.set(key,{shape,items:[]})
    const t=this.tmp;t.position.set(x,y,z);t.scale.set(w,h,d);t.rotation.set(rx,ry,rz,'YXZ');t.updateMatrix()
    this.list.get(key).items.push([t.matrix.clone(),new T.Color(color)])
  }
  block(...a){this.add(box,...a)}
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
      items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)
        if(shape.userData.furniture)bindProp(mesh,i,m,shape.userData.furniture)
      })
      mesh.userData.detail=this.size<100;mesh.castShadow=mesh.receiveShadow=!shape.userData.contact;this.scene.add(mesh)
    }
    this.list.clear()
  }
}
export class Surface{
  p=[];uv=[];colors=[]
  tri(a,b,c,shade,uv=[[0,0],[1,0],[1,1]]){
    this.p.push(...a,...b,...c)
    const col=new T.Color(shade)
    for(let i=0;i<3;i++){this.colors.push(col.r,col.g,col.b);this.uv.push(...uv[i])}
  }
  quad(a,b,c,d,shade,w=1,h=1){
    this.tri(a,b,c,shade,[[0,0],[w,0],[w,h]])
    this.tri(a,c,d,shade,[[0,0],[w,h],[0,h]])
  }
  geometry(){
    const g=new T.BufferGeometry()
    for(const [name,arr,size] of [['position',this.p,3],['uv',this.uv,2],['color',this.colors,3]])g.setAttribute(name,new T.Float32BufferAttribute(arr,size))
    g.computeVertexNormals();return g
  }
  flush(scene,map=null,cast=false,unlit=false){
    if(!this.p.length)return
    const Mat=unlit?T.MeshBasicMaterial:T.MeshLambertMaterial
    const mesh=new T.Mesh(this.geometry(),new Mat({map,vertexColors:true,side:T.DoubleSide}))
    mesh.receiveShadow=true;mesh.castShadow=cast;scene.add(mesh);return mesh
  }
}
export function label(scene,value,x,y,z,angle,w,h,bg='#15474a',fg='#ffffff'){
  const map=texture((c,a,b)=>{
    c.fillStyle=bg;c.fillRect(0,0,a,b);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
    c.font='bold 78px Arial';c.fillText(value,a/2,b/2+4,a*.89)
  },512,128)
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
  mesh.position.set(x,y,z);mesh.rotation.y=angle;scene.add(mesh)
}
export function sky(scene,rng,tiles){
  const dome=new T.Mesh(new T.SphereGeometry(4800,48,32),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:{day:{value:1},gold:{value:0},sunDir:{value:new T.Vector3()}},
    vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 v;uniform float day;uniform float gold;uniform vec3 sunDir;
    float hash(vec2 p){return fract(sin(dot(p,vec2(71.3,96.7)))*4375.5);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(v);float h=max(d.y,0.);
    vec3 col=mix(vec3(1.,.90,.73),vec3(.49,.705,.865),smoothstep(-.04,.22,h));
    col=mix(col,vec3(.094,.32,.557),pow(h,.68));
    vec2 p=d.xz/(.055+h)*vec2(1.7,2.4);
    float n=noise(p)*.58+noise(p*2.6)*.27+noise(p*6.)*.11+noise(p*17.)*.04;
    col=mix(col,vec3(1.,.98,.93),smoothstep(.49,.78,n)*.69*smoothstep(.02,.13,h));
    col+=vec3(.57,.4,.19)*pow(max(0.,dot(d,sunDir)),10.);
    col=mix(col,vec3(1.,.53,.34),gold*.91*exp(-h*7.));
    float star=step(.998,hash(floor(d.xy*600.)))*smoothstep(.05,.4,h);
    vec3 night=mix(vec3(.21,.17,.35),vec3(.035,.07,.17),smoothstep(.0,.32,h))+star;
    gl_FragColor=vec4(mix(night,col,day),1.);
    gl_FragColor=sRGBTransferEOTF(gl_FragColor);
    #include <colorspace_fragment>
    }`
  }))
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
