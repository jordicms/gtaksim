import * as T from 'three'

// Original metric model. Local -Z is forward, and the footprint is centred
// on the two bumpers. The three flags match the traffic chassis materials.
const snow=1,led=2,red=3,glass=0x244055,ink=0x151d27,rubber=0x242b33,trim=0x303a43,
 silver=0xd6dce1,steel=0x80939e
const axles=[-1.416,1.319],tyre=.344
const sides=[-1,1]
const lerp=(a,b,t)=>a+(b-a)*t

// Flat panels with independent normals along creases. Use one indexed
// buffer so dents, breakaway parts and the cabin use the usual car rig.
function surfaces(){
 const pos=[],rgb=[],finish=[],index=[],sample=new T.Color()
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3()
 function face(m,dir,...points){
   const start=finish.length
   a.fromArray(points[0]);b.fromArray(points[1]);c.fromArray(points[2])
   n.crossVectors(b.sub(a),c.sub(a))
   if(n.dot(a.fromArray(dir))<0)points.reverse()
   sample.setHex(m<=3?0xffffff:m)
   for(const p of points){
     pos.push(...p);finish.push(m<=3?m:0);rgb.push(sample.r,sample.g,sample.b)
   }
   for(let j=2;j<points.length;j++)index.push(start,start+j-1,start+j)
 }
 function box(m,x,y,z,w,h,d){
   const pt=(i,j,k)=>[x+i*w/2,y+j*h/2,z+k*d/2]
   for(const s of sides){
     face(m,[s,0,0],pt(s,-1,-1),pt(s,1,-1),pt(s,1,1),pt(s,-1,1))
     face(m,[0,s,0],pt(-1,s,-1),pt(1,s,-1),pt(1,s,1),pt(-1,s,1))
     face(m,[0,0,s],pt(-1,-1,s),pt(1,-1,s),pt(1,1,s),pt(-1,1,s))
   }
 }
 function geometry(){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   g.setAttribute('finish',new T.Uint8BufferAttribute(finish,1))
   g.setIndex(index);g.computeVertexNormals()
   return g
 }
 return {face,box,geometry}
}

// Half breadth, top of shoulder and beltline at each cross section.
const profile=[
 [-2.303,.66,.824],[-2.258,.772,.855],[-2.138,.849,.881],[-1.88,.89,.906],
 [-1.57,.92,.931],[-1.32,.9295,.951],[-.99,.921,.971],[-.7,.916,.984],
 [.1,.913,1.002],[.8,.922,1.031],[1.27,.9295,1.069],[1.65,.923,1.083],
 [1.962,.913,1.091],[2.143,.884,1.086],[2.247,.841,1.065],[2.303,.725,1.039]
]
function section(z){
 let k=1
 while(profile[k][0]<z&&k<profile.length-1)k++
 const a=profile[k-1],b=profile[k],t=(z-a[0])/(b[0]-a[0])
 return [lerp(a[1],b[1],t),lerp(a[2],b[2],t)]
}
function skin({face,box}){
 const stations=new Set(profile.map(([z])=>z))
 for(const hub of axles)for(let i=-9;i<=9;i++)stations.add(hub+.425*Math.sin(i*Math.PI/18))
 const steps=[...stations].sort((a,b)=>a-b)
 const top=[0,1,0]
 for(const s of sides){
   const out=[s,0,0]
   let last
   for(const z of steps){
     const [w,y]=section(z)
     const dz=Math.min(...axles.map(h=>Math.abs(h-z)))
     const arch=dz<=.425001
     const low=arch?.356+Math.sqrt(Math.max(0,.425**2-dz*dz)):.283
     const p=(u,v)=>[u*s,v,z]
     // The dark skirt tucks under the doors and rises over both wheels.
     const edge=[p(arch?w-.003:w-.079,arch?low-.038:.161),
       p(w-.012,arch?low-.031:.218),p(w,low+.006),p(w-.016,low+(y-low)*.26),
       p(w-.003,y-.123),p(w,y-.065),p(w-.034,y-.022),p(w-.109,y-.005),
       p(w-.209,y+.006),p(0,y+.016)]
     if(last)for(let i=0;i<edge.length-1;i++){
       face(i===0?ink:i===1?trim:snow,i<5?out:top,last[i],edge[i],edge[i+1],last[i+1])
     }
     last=edge
   }
   // Around the tyres, the liner and its projecting dark lip follow the arch.
   for(const hub of axles){
     let prev
     for(let i=0;i<=22;i++){
       const a=-Math.PI*.56+i*Math.PI*1.12/22
       const at=(r,shift)=>{
         const z=hub+r*Math.sin(a)
         return [(section(z)[0]+shift)*s,.356+r*Math.cos(a),z]
       }
       const edge=[at(.384,-.275),at(.384,.005),at(.423,.006),at(.43,-.004)]
       if(prev)for(let k=0;k<3;k++)face(k===1?trim:ink,k?out:[0,-1,0],prev[k],edge[k],edge[k+1],prev[k+1])
       prev=edge
     }
   }
   // Vertical door joints, swage, pull handles, black rocker trim.
   for(const [z,end] of [[-.937,-.902],[.187,.138],[1.183,.903]]){
     const line=(z,y)=>[(section(z)[0]-.004)*s,y,z]
     let prev
     for(let i=0;i<=6;i++){
       const d=lerp(end,z,i/6),y=lerp(.301,section(z)[1]-.038,i/6)
       const edge=[line(d-.0035,y),line(d+.0035,y)]
       if(prev)face(steel,out,...prev,edge[1],edge[0])
       prev=edge
     }
   }
   for(const z of [.031,1.014]){
     const [w,y]=section(z)
     box(steel,s*w,y-.112,z,.012,.042,.177)
     box(snow,s*(w+.009),y-.107,z,.025,.025,.168)
   }
   box(trim,.901*s,.229,-.049,.033,.081,1.838)
 }
 box(ink,0,.197,-.012,1.407,.077,4.375)
 for(const hub of axles)box(ink,0,.519,hub,1.521,.413,.716)
}

// The screen, panoramic roof and hatch form one continuous fastback.
// Move the C-pillar inwards as the glass narrows towards the rear.
function cabin({face,box}){
 const roof=[
  [-1.128,.957,.823],[-1.017,1.027,.795],[-.655,1.277,.741],
  [-.414,1.411,.707],[-.309,1.451,.699],[-.103,1.473,.689],
  [.29,1.479,.682],[.674,1.455,.68],[.935,1.414,.679],
  [1.207,1.344,.687],[1.458,1.241,.708],[1.845,1.087,.776],[1.953,1.055,.806]
 ]
 for(const s of sides){
   const out=[s,0,0],up=[0,1,0]
   let last
   for(const [i,[z,y,w]] of roof.entries()){
     const [width,h]=section(z),base=h-.013
     const top=Math.max(base+.006,y-.066)
     const edge=[[0,y,z],[(w-.079)*s,y-.011,z],[(w-.039)*s,y-.017,z],
       [w*s,y-.046,z],[(w+.017)*s,top,z],[(width-.075)*s,base+.029,z],
       [(width-.066)*s,base+.014,z],[(width-.05)*s,base,z]]
     if(last){
       const pillar=i>=10||i<2
       const m=i=>[glass,ink,snow,ink,pillar?snow:glass,ink,snow][i]
       for(let j=0;j<7;j++){
         const mat=i===1||i===12||i===4&&j<3||i===9&&j<3?snow:m(j)
         face(mat,j<=2?up:out,last[j],edge[j],edge[j+1],last[j+1])
       }
     }
     last=edge
   }
   for(const [lo,hi,y,z] of [[.17,.304,1.424,.262],[1.13,1.181,1.285,1.121]]){
     const x=z<0?.731:.71,b=section(lo)[1]+.014
     face(ink,out,[.851*s,b,lo],[.851*s,b,hi],[(x+.016)*s,y,z+(hi-lo)*.75],[x*s,y,z])
   }
   // Inset window edges continue into the shoulder and bonnet.
   const trimAt=(z,u)=>[s*(section(z)[0]-.053),section(z)[1]+u,z]
   for(const [a,b] of [[-1.024,-.1],[-.1,.71],[.71,1.194]]){
     face(ink,out,trimAt(a,.002),trimAt(a,.019),trimAt(b,.019),trimAt(b,.002))
   }
   face(ink,out,[s*.85,.996,-.997],[s*.842,.999,-.873],[s*.734,1.349,-.345],[s*.728,1.367,-.416])
   face(snow,out,[s*.849,.97,-1.099],[s*.853,.986,-.997],[s*.731,1.367,-.416],[s*.744,1.313,-.571])
   // Frameless, black mirror with a narrow indicator.
   box(ink,.882*s,1.03,-.851,.117,.034,.051)
   box(ink,.935*s,1.092,-.852,.115,.092,.129)
   box(trim,.938*s,1.14,-.85,.102,.016,.115)
   box(steel,.936*s,1.091,-.784,.097,.076,.008)
   box(silver,.939*s,1.097,-.919,.089,.009,.006)
 }
}

function badge(face,point,normal){
 for(const s of sides){
   const arm=(x,y)=>point(s*x,s*y)
   face(silver,normal,arm(.005,.007),arm(.069,0),arm(.019,.019))
   face(steel,normal,arm(.007,.005),arm(.019,.019),arm(0,.069))
 }
}
function ends({face,box}){
 const front=[0,0,-1],back=[0,0,1]
 for(const s of sides){
   // Continuous bumper faces, with dark edges wrapping around to the arches.
   const end=(z,w,h,dir)=>{
     let prev
     for(const [y,u] of [[.161,w-.079],[.218,w-.012],[.289,w],[h-.123,w-.003],
       [h-.065,w],[h-.022,w-.034],[h-.005,w-.109],[h+.006,w-.209],[h+.016,0]]){
       const row=[[0,y,z],[u*s,y,z]]
       if(prev)face(y<.3?trim:snow,dir,...prev,...(u?[row[1],row[0]]:[row[0]]))
       prev=row
     }
   }
   end(-2.303,.66,.824,front);end(2.303,.725,1.039,back)
   const f=(x,y,d=.01)=>[x*s,y,-2.303+Math.max(0,x-.658)*.86-d]
   const b=(x,y,d=.01)=>[x*s,y,2.303-Math.max(0,x-.713)*.6+d]
   // Body-coloured nose insert, camera, cut-back corners and lower intake.
   face(trim,front,f(0,.826),f(.504,.826),f(.498,.683),f(.385,.597),f(0,.591))
   face(0xe4e8ec,front,f(0,.813,.012),f(.49,.813,.012),f(.483,.697,.012),f(.38,.624,.012),f(0,.621,.012))
   face(ink,front,f(0,.43),f(.509,.43),f(.604,.334),f(0,.334))
   for(let i=0;i<3;i++)box(trim,.267*s,.349+i*.032,-2.32,.529,.005,.009)
   face(trim,front,f(.59,.398,.019),f(.655,.407,.019),f(.655,.308,.019))
   face(trim,front,f(.652,.406,.022),f(.783,.591,.065),f(.765,.321,.064),f(.653,.31,.022))
   face(ink,front,f(.607,.397,.017),f(.762,.43,.069),f(.766,.377,.069),f(.635,.367,.017))
   face(silver,front,f(.715,.405,.065),f(.751,.412,.075),f(.751,.384,.075),f(.715,.383,.065))
   // The lit T turns down at the outside and follows the bonnet line.
   const lamp=[[.512,-2.315,.802,.69],[.63,-2.316,.818,.672],[.778,-2.26,.847,.677],
     [.842,-2.174,.864,.687],[.888,-1.934,.876,.755]]
   let prev
   for(const [i,[x,z,y,low]] of lamp.entries()){
     const at=(h,d)=>[s*(x+d),h,z-d]
     const row=[at(y,0),at(low,0),at(y-.017,.003),at(y-.04,.003)]
     if(prev){
       face(ink,front,prev[0],prev[1],row[1],row[0])
       face(i===4?steel:led,front,prev[2],prev[3],row[3],row[2])
     }
     prev=row
   }
   face(led,front,[.796*s,.84,-2.251],[.834*s,.846,-2.199],[.813*s,.697,-2.239],[.791*s,.692,-2.267])
   // Rear light blade with hooked ends continuing on the quarters.
   for(const [x,u] of [[0,.69],[.69,.831]]){
     face(ink,back,b(x,.999),b(u,.999),b(u,.918),b(x,.918))
     face(red,back,b(x,.98,.017),b(u,.98,.017),b(u,.943,.017),b(x,.943,.017))
   }
   face(ink,back,b(.69,.939),b(.844,.945),b(.858,.801),b(.698,.809))
   face(red,back,b(.788,.958,.02),b(.829,.962,.02),b(.84,.84,.02),b(.791,.829,.02))
   face(red,back,b(.83,.831,.02),b(.827,.861,.02),b(.683,.857,.02),b(.696,.829,.02))
   for(const [a,c] of [[2.262,2.145],[2.145,1.923]]){
     const p=(z,d,y)=>[s*(section(z)[0]+d),y,z]
     face(ink,[s,0,0],p(a,.003,.994),p(c,.003,1.02),p(c,.003,.921),p(a,.003,.912))
     face(red,[s,0,0],p(a,.006,.979),p(c,.006,.992),p(c,.006,.953),p(a,.006,.942))
   }
   face(trim,back,b(.253,.517),b(.63,.565),b(.704,.227),b(0,.222),b(0,.517))
   box(0xb52e36,.595*s,.512,2.319,.148,.023,.009)
 }
 box(ink,0,.736,-2.322,.129,.124,.011)
 box(0x46525b,0,.719,-2.331,.119,.084,.013)
 box(glass,0,.776,-2.337,.029,.024,.009)
 box(snow,0,1.047,2.278,1.48,.03,.072)
 // Plain, unnumbered plates.
 for(const s of sides){
   box(ink,0,.454,2.325*s,.528,.128,.018)
   box(0xe9ebea,0,.454,2.338*s,.505,.108,.011)
 }
 badge(face,(x,y)=>[x,section(y-2.156)[1]+.022,-2.156+y],[0,1,0])
 badge(face,(x,y)=>[x,.767+y,2.323],back)
}

export function fastback(){
 const part=surfaces()
 skin(part);cabin(part);ends(part)
 return part.geometry()
}

export function alloy(i){
 const {face,geometry}=surfaces(),s=i%2?1:-1
 const point=(a,r,x)=>[s*x,r*Math.cos(a),r*Math.sin(a)]
 const out=[s,0,0],turn=Math.PI*2
 const rings=[
   [-.11,.26,ink],[-.105,.317,rubber],[-.079,tyre,ink],[.079,tyre,ink],
   [.111,.318,rubber],[.113,.26,ink],[.115,.245,steel],[.116,.239,silver],
   [.087,.229,ink],[.083,.174,trim],[.083,.071,rubber],[.124,.054,steel],[.124,.04,ink]
 ]
 for(let j=0;j<36;j++){
   const a=j*turn/36,b=(j+1)*turn/36
   let prev
   for(const [x,r,m] of rings){
     const row=[point(a,r,x),point(b,r,x)]
     if(prev)face(m,x<.08?[0,Math.cos(a),Math.sin(a)]:out,...prev,row[1],row[0])
     prev=row
   }
   face(rubber,out,...prev,[.124*s,0,0])
 }
 for(let j=0;j<5;j++){
   const a=j*turn/5
   for(const k of sides){
     const spoke=(d,r)=>point(a+k*d,r,.118)
     face(k===1?silver:steel,out,spoke(.008,.045),spoke(.299,.05),spoke(.231,.24),spoke(.071,.24))
   }
 }
 const g=geometry();g.deleteAttribute('finish')
 return {geometry:g,offset:new T.Vector3((i<2?.801:.8005)*s,tyre,axles[i>>1])}
}
