import {BufferGeometry,Float32BufferAttribute,Vector3,Color,CatmullRomCurve3,TubeGeometry,SphereGeometry,Mesh,MeshStandardMaterial} from 'three'

// Original seated sculpture. The long robe, lifted right palm and hair
// silhouette should also be legible edge-on from the N-340. All sections
// share one indexed mesh, with the colour variation baked into its vertices.
export function bronzeFigure(){
 const pos=[],colour=[],indices=[],tint=new Color()
 const gold='#eaca81',shade='#c39755',edge='#ffdf98',hair='#ac8855',robe='#d6ac67',deep='#795032'
 function point(x,y,z){
   pos.push(x,y,z);colour.push(tint.r,tint.g,tint.b)
 }
 function append(g,col){
   tint.set(col)
   const {position:p}=g.attributes,offset=pos.length/3
   for(let i=0;i<p.count;i++)point(p.getX(i),p.getY(i),p.getZ(i))
   for(const i of g.index.array)indices.push(offset+i)
   g.dispose()
 }
 function bead(col,x,y,z,w,h,d,rz=0,rx=0,n=9){
   append(new SphereGeometry(1,n,Math.max(4,n>>1)).scale(w,h,d).rotateX(rx).rotateZ(rz).translate(x,y,z),col)
 }
 function line(col,r,pts,segments=12){
   const curve=new CatmullRomCurve3(pts.map(p=>new Vector3(...p)))
   append(new TubeGeometry(curve,segments,r,6,false),col)
 }
 function cast(col,sections,n=22){
   tint.set(col)
   for(const [j,[y,w,d,z,x=0]] of sections.entries()){
     const k=pos.length/3
     for(let i=0;i<n;i++){
       const a=Math.PI*2*i/n
       point(x+Math.sin(a)*w,y,z+Math.cos(a)*d)
       if(!j)continue
       const u=k+i,v=k+(i+1)%n
       indices.push(u-n,v-n,u,v-n,v,u)
     }
   }
 }
 // The lower edge flares out over crossed shins. Section widths are
 // radii, heights are measured above the top face of the stone plinth.
 cast(robe,[[0,2.31,1.58,-.06],[.24,2.52,1.58,-.03],[.72,2.37,1.39,-.07],
  [1.32,1.54,1.02,-.31],[1.75,1.08,.82,-.37],[2.25,.99,.761,-.38],
  [2.83,1.12,.805,-.4],[3.32,1.29,.784,-.43],[3.65,1.24,.723,-.39],
  [3.81,.87,.642,-.38],[3.97,.587,.54,-.342],[4.19,.43,.392,-.315]])
 for(const k of [-1,1]){
   bead(robe,1.58*k,.705,.463,1.33,.68,.863,-k*.063,0,15)
   bead(gold,.84*k,.49+k*.062,1.224,1.53,.387,.494,-k*.171,.13,15)
   bead(gold,.73*k,.992,1.17,.759,.204,.362,-k*.218)
   for(let i=0;i<5;i++)bead(edge,k*(1.245+i*.044),1.161-i*.048,1.39-i*.105,.126,.091,.085)
   for(let i=0;i<3;i++)line(i===1?shade:edge,.034,[[k*1.1,1.46-i*.238,.414],
     [k*(1.76+i*.17),1.26-i*.03,.803],[k*(2.32+i*.16),.92,1.119-i*.122],[k*(2.23+i*.15),.245,.97-i*.12]])
 }
 // Robe thrown over one shoulder, with folds crossing the chest.
 for(let i=0;i<6;i++)line(i%2?edge:shade,.046,[[1.03-i*.091,3.713+i*.034,.04],
    [.76-i*.066,3.06+i*.098,.294],[.08-i*.084,2.54+i*.112,.421],
    [-.882,2.19+i*.139,.068],[-.99,2.18+i*.14,-.459]])
 // Left hand open over the knee. The right forearm comes forward
 // before the wrist turns up, leaving daylight between arm and chest.
 for(const k of [-1,1]){
   bead(robe,1.246*k,2.785,-.2,.504,1.012,.536,k*.236,-.261,16)
   bead(robe,1.471*k,1.995,.098,.445,.527,.456)
 }
 line(gold,.292,[[1.474,2.05,.123],[1.445,1.77,.593],[1.179,1.521,.959],[.942,1.382,1.124]])
 bead(gold,.76,1.351,1.258,.428,.142,.252,.131)
 for(let i=0;i<4;i++)bead(gold,.384,1.33+i*.009,1.097+i*.11,.257,.064,.061,.137)
 bead(gold,.733,1.458,1.47,.231,.076,.083,.194)
 line(gold,.267,[[-1.45,1.956,.051],[-1.539,2.129,.572],[-1.601,2.47,.963],[-1.647,2.99,1.21]])
 bead(gold,-1.643,3.217,1.203,.325,.471,.167,-.11,-.048,14)
 for(let i=0;i<4;i++){
   const h=[.24,.318,.347,.312][i],x=-1.882+i*.148
   bead(gold,x,3.502+h*.76,1.195,.078,h,.09,.04-i*.037,-.048)
 }
 bead(gold,-1.31,3.304,1.245,.111,.288,.086,-.614)
 line(shade,.022,[[-1.86,3.29,1.328],[-1.679,3.263,1.37],[-1.47,3.36,1.345]],6)
 // Face and neck. Lowered eyelids, long ears and a raised hair knot.
 cast(gold,[[3.71,.66,.54,-.349],[4.07,.478,.446,-.302],[4.35,.463,.481,-.244],
   [4.57,.587,.603,-.21]])
 cast(gold,[[4.102,.098,.119,.235],[4.163,.321,.32,.13],[4.284,.516,.521,.037],
   [4.535,.661,.672,-.06],[4.829,.727,.708,-.089],[5.117,.761,.727,-.115],
   [5.45,.738,.744,-.156],[5.74,.531,.535,-.133],[5.9,.05,.077,-.122]],32)
 for(const k of [-1,1]){
   bead(gold,k*.723,4.76,-.07,.181,.462,.153,k*.134)
   bead(shade,k*.802,4.794,.041,.067,.246,.059,k*.172)
   line(shade,.037,[[.088*k,5.013,.594],[.327*k,5.116,.546],[.568*k,5.109,.358]],9)
   bead(edge,.294*k,4.878,.553,.202,.078,.062,0,0,14)
   line(deep,.016,[[.125*k,4.882,.61],[.289*k,4.838,.611],[.472*k,4.911,.523]],9)
 }
 bead(gold,0,4.781,.613,.094,.243,.101,0,-.335)
 bead(edge,0,4.598,.689,.143,.078,.101)
 bead(shade,0,4.392,.597,.184,.073,.051)
 line(deep,.015,[[-.209,4.424,.562],[0,4.393,.646],[.209,4.424,.562]],10)
 bead(edge,0,5.114,.617,.041,.051,.035)
 bead(hair,0,5.475,-.21,.817,.667,.793,0,0,19)
 for(let j=0;j<7;j++){
   const r=[.738,.784,.765,.689,.562,.404,.252][j],n=Math.ceil(31*r)
   for(let i=0;i<n;i++){
     const a=2*Math.PI*(i+(j%2)*.5)/n
     bead(i%2?hair:shade,Math.sin(a)*r,5.241+j*.153-(1-Math.cos(a))*.174*(1-j/6),
       Math.cos(a)*r-.155,.113,.132,.113,0,0,6)
   }
 }
 bead(hair,0,6.127,-.149,.314,.344,.32,0,0,13)
 bead(edge,0,6.456,-.143,.087,.143,.088)
 const geometry=new BufferGeometry()
 geometry.setAttribute('position',new Float32BufferAttribute(pos,3))
 geometry.setAttribute('color',new Float32BufferAttribute(colour,3))
 geometry.setIndex(indices);geometry.computeVertexNormals()
 return geometry
}

export function monument({scene,height},p){
 const mesh=new Mesh(bronzeFigure(),new MeshStandardMaterial({
   metalness:.26,roughness:.48,vertexColors:true
 }))
 mesh.position.set(p[0],height(p[0],p[1])+.872,p[1])
 mesh.rotation.y=p[2]
 mesh.castShadow=mesh.receiveShadow=true
 scene.add(mesh)
}
