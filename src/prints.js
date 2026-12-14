import {random} from './geo.js'

// Original front elevations in flat inks for the illustrated edition.
// The subject is pinned at the optical centre of the 900 × 600 print.
export function printVilla(canvas,lens,index){
 const c=canvas.getContext('2d')
 const ink='#14384a',sand='#f8cb7f',cream='#fff0cc',blanc='#fff9e7',red='#c7513c',teal='#208680'
 const schemes=[
   ['#8ad6cd','#4d9db3','#f8faf1','#d1e3cc'],
   ['#f5d378','#f3985d','#eea269','#bf5d40'],
   ['#93d1dc','#45788d','#edac79','#c56541'],
   ['#eda77d','#c56874','#fff7d9','#c9ddcd']
 ]
 const [sky,haze,milk,shade]=schemes[index]
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function disc(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function poly(points,color){
   c.fillStyle=color;c.beginPath()
   for(const p of points)c.lineTo(...p)
   c.closePath();c.fill()
 }
 const rng=random(index+317)
 const horizon=c.createLinearGradient(0,0,0,470)
 horizon.addColorStop(0,haze);horizon.addColorStop(1,sky)
 rect(0,0,900,600,horizon)
 c.save()
 c.translate((.5+lens.dx)*900,(.5+lens.dy)*600)
 c.scale(lens.zoom,lens.zoom)
 disc(index%2?247:-236,-155,78,'#ffe68d')
 for(let i=0;i<11;i++)rect(rng()*1260-630,rng()*156-227,22+rng()*121,1+3*rng(),'#fff6df73')
 poly([[-980,138],[-710,-84],[-455,4],[-308,-48],[54,66],[376,-103],[558,-46],[672,-170],[970,91],[970,280],[-980,280]],'#357883')
 for(let i=-840;i<850;i+=41)disc(i,93-rng()*70,28+35*rng(),i%3?teal:ink)
 rect(-970,130,1940,530,cream)
 for(let i=0;i<7;i++)rect(-920,160+16*i,1840,3,i%2?sand:'#efac65')
 function windowAt(x,y,w=29,h=51){
   rect(x-w/2-3,y-3,w+6,h+7,cream);rect(x-w/2,y,w,h,ink)
   rect(x-w/2+3,y+8,w-6,h-8,teal);rect(x-1,y,2,h,cream)
 }
 function roof(x,y,w,h){
   poly([[x-w/2-5,y],[x+w/2+5,y],[x+w*.29,y-h],[x-w*.31,y-h]],red)
   rect(x-w/2-7,y,w+14,6,cream)
 }
 function rail(y,w){
   rect(-w/2,y,w,3,ink)
   for(let i=-w/2;i<w/2+1;i+=10)rect(i,y,1.8,24,ink)
 }
 if(index===0){
   rect(-36,-160,25,61,ink);rect(-41,-170,35,12,blanc)
   for(let i=0;i<2;i++){
     const y=i?10:-95,w=i?430:342
     rect(-w/2,y,w,115,milk);rect(-w/2,y,w*.18,115,shade)
     for(let j=-4;j<=4;j++)windowAt(w*j/10,y+34,j===4||j===-4?17:28,36)
     rect(-w/2-8,y-7,w+16,12,cream);rail(y-31,w+8)
     rect(-w/2,y+5,w,8,'#88b6ae')
   }
 }else if(index===1){
   rect(-184,-37,368,167,milk);roof(0,-37,370,63)
   rect(24,-128,109,91,milk);roof(78,-128,112,29)
   windowAt(78,-113,23,36)
   for(let j=-2;j<=2;j++)windowAt(j*57,-14,31,77)
   rect(-23,46,46,87,ink);roof(0,14,405,41)
   for(let j=-3;j<=3;j++){
     rect(j*61-6,19,12,111,cream);rect(j*61-10,17,20,12,blanc)
   }
 }else if(index===2){
   rect(-205,-54,410,189,milk);roof(0,-54,410,53)
   for(let i=-2;i<=2;i++){
     const x=i*58
     windowAt(x,-35,27,42);disc(x,79,22,ink);rect(x-22,79,44,55,ink)
     rect(x+26,61,6,73,cream)
   }
   rect(-200,34,400,9,blanc);rail(12,300)
   for(const x of [-192,192]){
     rect(x-48,-128,96,260,shade);rect(x-48,-128,79,260,milk)
     roof(x,-128,106,38)
     for(const y of [-111,-31,48]){
       for(const dx of [-17,17])windowAt(x+dx,y,20,44)
       rect(x-48,y+57,96,5,cream)
     }
   }
 }else{
   rect(-41,-174,116,48,cream)
   rect(-179,-131,358,266,milk);rect(-180,-131,53,266,shade)
   for(let j=0;j<4;j++){
     const y=-134+65*j
     for(let k=-2;k<=2;k++)windowAt(k*64,y+12,51,48)
     rect(-195,y,390,9,blanc)
     if(j<3)rail(y+40,360)
   }
   rect(-244,63,488,16,teal)
   for(let i=-5;i<=5;i++)rect(46*i,79,7,57,cream)
 }
 for(const i of [-1,1]){
   const x=i*(298+49*rng()),y=-94-64*rng()
   poly([[x-12,144],[x+10,144],[x+24*i,y],[x+15*i,y]],ink)
   const top=x+18*i
   for(let j=0;j<12;j++){
     c.save();c.translate(top,y);c.rotate(j*.53+rng()*.16);c.scale(1+rng()*.56,1)
     c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(55,-47,99,7);c.quadraticCurveTo(57,-15,0,0)
     c.fillStyle=j%3?ink:'#155e61';c.fill();c.restore()
   }
   poly([[x-12,144],[x+10,144],[x-76,150],[x-178,150]],shade)
 }
 for(const [x,y] of [[-60,-192],[-8,-209],[73,-182]])poly([[x-16,y-7],[x,y-3],[x+19,y-9],[x,y+3]],ink)
 rect(-960,211,1920,420,teal)
 for(let i=0;i<180;i++)rect(rng()*1730-865,215+rng()*300,18+63*rng(),3,rng()>.35?'#62b6aa':'#fdefc6')
 c.restore()
}
