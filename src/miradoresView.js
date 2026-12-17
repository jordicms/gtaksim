import {Mesh} from 'three'
import {Surface,texture} from './art.js'
import {random} from './geo.js'
import {stoneMaterial} from './pbr.js'
import {brickwork} from './brickwork.js'
import {streetFrame} from './coastProps.js'
import {kit,ink,wood,white,ivory} from './hotelGardens.js'
import {desertInn,bruno,refugi} from './bancales.js'
import {steps,patio,landing} from './miradores.js'
import {patioProps} from './miradorGarden.js'
import {fittings} from './miradorWalls.js'

const iron='#393a37',linen='#e6d3b1',sand='#d9bf9f',clay='#b05838'

// A seamless grid with shared, displaced corners for the cut stones.
// Each floor gets its own metre-aligned UVs, not a texture per table.
// Use the same relief shader as the streets on the other side of town.
function flagstones(regular){
 const rng=random(8471)
 const map=texture((c,w)=>{
   const n=regular?9:7,span=w/n,r=(regular?0:.46)*span
   const pts=Array.from({length:n*n},()=>[(rng()-.5)*r,(rng()-.5)*r])
   const vertex=(x,y)=>{
     const [a,b]=pts[(x+n)%n+(y+n)%n*n]
     return [span*x+a,span*y+b]
   }
   c.fillStyle='#efe4d5'
   c.fillRect(0,0,w,w)
   c.strokeStyle=regular?'#92877d':'#fffaf1'
   c.lineWidth=regular?1.54:2.08
   for(let j=-1;j<=n;j++)for(let i=-1;i<=n;i++){
     const [u,v]=pts[(i+n)%n+n*((j+n)%n)]
     const grey=regular?219+Math.floor(9*Math.cos(i*6.283/n+j*12.566/n)):221+Math.floor((u+v)*.59)
     c.fillStyle='rgb('+grey+','+(grey-2)+','+(grey-5)+')'
     c.beginPath()
     c.moveTo(...vertex(i,j))
     c.lineTo(...vertex(i+1,j))
     c.lineTo(...vertex(i+1,j+1))
     c.lineTo(...vertex(i,j+1))
     c.closePath()
     c.fill()
     c.stroke()
   }
   for(let i=0;i<11062;i++){
     c.fillStyle=i%2?'#ffffff1d':'#63492c14'
     c.fillRect(w*rng(),w*rng(),1+rng()*2,1.4)
   }
 },384)
 return stoneMaterial(map,'inn')
}
function floors(view,f,mat){
 const surface=new Surface()
 function slab(x1,z1,x2,z2,y,c){
   const q=(x,z)=>f.point(x,z,y,true)
   const uv=(x,z)=>[x*.284,z*.284]
   surface.tri(q(x1,z1),q(x1,z2),q(x2,z2),c,[uv(x1,z1),uv(x1,z2),uv(x2,z2)])
   surface.tri(q(x1,z1),q(x2,z2),q(x2,z1),c,[uv(x1,z1),uv(x2,z2),uv(x2,z1)])
 }
 function build(){
   const mesh=new Mesh(surface.geometry(),mat)
   mesh.receiveShadow=true
   view.scene.add(mesh)
 }
 return {slab,build}
}

function palmes(view,material){
 const f=kit(view,desertInn),{b,t,floor,instance}=f
 const {slab,build}=floors(view,f,material)
 floor('#dac8ac',-.76,9.24,37.88,11.86,.016)
 slab(-20.94,-10.78,18.34,4.24,.052,'#dca482')
 slab(-18.37,-31.37,16.06,-10.78,.052,'#e3bf9a')
 build()
 for(const k of [-1,1]){
   const x=k<0?-14.69:12.13
   for(let i=0;i<=3;i++)b('#f1e4c9',x,5.19+i*3.2,.06,5.42,.022,.079)
   b('#f1e4c9',x+2.69*k,9.99,.06,.082,.022,9.67)
 }
 // Retractable canvases in three bays between dark square rafters.
 for(let i=0;i<4;i++)b(iron,3.28+3.8*i,-2.23,3.167,.128,.197,8.48,0,.033)
 for(const z of [-6.31,1.85])b(iron,8.99,z,3.17-(z+2.23)*.033,11.69,.184,.146)
 for(let j=0;j<3;j++){
   const x=5.18+j*3.8
   const n=[9,5,11][j]
   for(let i=0;i<n;i++){
     const z=-6.22+.694*(i+.5),h=3.186-(z+2.23)*.033
     b(i%2?'#f8f2e4':'#fffaf1',x,z,h,3.71,.074,.718,0,.033)
     t(white,x,z+.319,h+.027,.063,3.76,.062,0,0,Math.PI/2)
   }
   for(let i=0;i<12-n;i++){
     const z=-6.221+.695*n+.139*i
     b(ivory,x,z,3.32-(z+2.23)*.033,3.69,.112,.228,0,i%2?.743:-.743)
   }
 }
 // The façade graphic carries the lettering. The small row of tiles
 // and the cast iron lamp project far enough to shade it in the sun.
 for(let i=-11;i<=11;i++)t(i%2?'#bc6b45':clay,i*.237,.281,3.387,.127,.791,.083,0,1.372)
 b(wood,0,.357,3.335,5.51,.118,.537,0,.156)
 b(ink,-1.944,.552,1.961,.223,.348,.24)
 instance(view.glass,'#fee7a1',-1.944,.68,1.97,.183,.291,.073)
 // Side passage out to the other terrace.
 for(const x of [-18.31,15.51]){
   for(let i=0;i<5;i++)b(sand,x,-7.12-4.58*i,.049,.153,.031,4.56)
 }
}

function restaurant(view,material){
 const f=kit(view,bruno),{b,t,floor,sign}=f
 const {slab,build}=floors(view,f,material)
 slab(-12.4,-5.24,12.88,8.88,.047,'#db9574')
 slab(-12.4,-29.47,14.31,-5.24,.047,'#dfb99d')
 build()
 floor('#d7ba95',.14,11.98,25.69,6.17,.029)
 floor('#e8cdac',28.14,.11,27.23,6.15,.048,'#dfc6a5')
 floor('#e2c29e',14.71,5.66,3.68,5.53,.036)
 for(let j=0;j<6;j++){
   const u=18.76+j*3.27
   const {point}=f
   const path=(x,z)=>point(x,z,.073)
   view.paint.quad(path(u,-2.18),path(u,2.77),path(u+.09,2.77),path(u+.09,-2.18),'#f4ebd0')
 }
 // Shared brickwork with the station, terraced houses and the kart
 // track. Keep just a few real projecting piers and sills in front
 // of the painted glazing, including the shadow underneath the eaves.
 const wall=brickwork(view,bruno,'#d79370'),lay=wall.at(f)
 for(const x of [-8.22,-5.53,-1.86,1.86,5.53,8.22]){
   lay(x,.186,1.634,.237,3.284,.287)
   b('#ebd1ac',x,.221,.243,.312,.423,.361)
   b('#e9c2a5',x,.21,3.139,.356,.187,.388)
 }
 for(const x of [-6.94,-3.69,3.69,6.94])lay(x,.167,.572,Math.abs(x)>5?2.45:3.37,.103,.341)
 wall.finish()
 b(wood,0,.249,3.251,17.29,.17,.682)
 for(let i=-34;i<=34;i++){
   const x=i*.251
   t(i%3?'#ac512f':'#bd623c',x,.359,3.473,.138,1.029,.106,0,1.386)
 }
 b('#f5ebd6',0,-.114,3.457,17.37,.201,1.792,0,.148)
 for(const x of [-5.59,0,5.59]){
   b(iron,x,-3.947,4.267,2.991,.064,.276)
   b(iron,x,-3.782,4.917,2.919,.051,.056)
   for(let i=-7;i<=7;i++)b(iron,x+i*.181,-3.783,4.578,.031,.654,.036)
 }
 sign('Bruno',1.573,.439,1.486,.478,.344,'#f4eee3','#814b39')
}

function elRefugi(view,material){
 const f=kit(view,refugi),{b,t,o,point,floor}=f
 const {top,left,right,front,back}=patio
 const {slab,build}=floors(view,f,material)
 function raised(a,c,d,z){
   b('#bd9573',(a+c)*.5,(d+z)*.5,top*.5-.087,c-a,top+.158,z-d)
   slab(a,d,c,z,top,'#e5bf9e')
 }
 raised(left,right,back,landing)
 raised(3.24,5.57,-3.34,back)
 for(const k of [-1,1]){
   const x=steps.x+k*steps.w/2
   raised(k<0?left:x,k<0?x:right,landing,front)
 }
 build()
 for(let i=0;i<steps.n;i++){
   const h=(i+1)*top/steps.n,z=front-(i+.5)*steps.run
   b('#ba987b',steps.x,z,h*.5-.039,steps.w,h+.067,steps.run)
   b('#f2dfba',steps.x,z,h-.018,steps.w,.036,steps.run+.024)
   b('#816448',steps.x,z+steps.run*.5,h-.051,steps.w,.026,.016)
 }
 floor('#d8caba',2.94,7.925,28.27,2.21,.046)
 floor('#d0b38b',9.28,27.47,26.61,18.73,.028,'#c7af86')
 floor('#ddbf96',16.28,17.14,7.48,2.75,.033)
 for(let j=0;j<7;j++){
   const x=-2.49+j*3.45,q=(u,v)=>point(u,v,.061)
   view.paint.quad(q(x,25.63),q(x,31.05),q(x+.076,31.05),q(x+.076,25.63),'#e6dcc0')
 }
 // A barrel-vault awning with low hanging, scalloped edges. The
 // curved ribs are individual sections, so the profile reads from
 // the road, underneath the roof and from an aircraft.
 const cover=new Surface()
 const y=z=>top+2.73+.961*(1-((z-3.45)/3.17)**2)
 const roof=(x,z)=>point(x,z,y(z),true)
 for(let j=0;j<14;j++){
   const z=.28+j*6.34/14,e=z+6.34/14
   cover.quad(roof(3.41,z),roof(3.41,e),roof(14.03,e),roof(14.03,z),j%4?'#ebd9b8':'#e5cead')
   const pitch=Math.atan2(y(z)-y(e),e-z)
   for(const x of [3.51,6.19,8.88,11.56,13.93])b(white,x,(z+e)/2,(y(z)+y(e))*.5-.052,.061,.084,Math.hypot(e-z,y(e)-y(z))+.026,0,pitch)
 }
 cover.flush(view.scene,null,true)
 for(const z of [.286,6.616]){
   b(white,8.721,z,top+2.689,10.795,.104,.104)
   b(linen,8.721,z,top+2.624,10.657,.241,.077)
   for(let i=0;i<27;i++)o(linen,3.61+i*.393,z,top+2.534,.199,.115,.049)
 }
 b(white,8.784,3.45,top+3.609,10.699,.074,.081)
 for(const x of [-1.612,1.612])b(wood,x,.198,top+2.507,.099,.206,.326)
}

export function miradorView(input,plan){
 const view=streetFrame(input)
 let broken
 for(const {origin} of plan.sites){
   if(origin===bruno)restaurant(view,flagstones(true))
   else{
     broken??=flagstones(false)
     if(origin===desertInn)palmes(view,broken)
     if(origin===refugi)elRefugi(view,broken)
   }
 }
 for(const item of plan.items)if(!patioProps(view,item))fittings(view,item)
}
