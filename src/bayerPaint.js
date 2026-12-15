// Original drawings in the colours of the fence opposite the theatre
// and of the berry mural on Passeig de Pérez Bayer.
export function merchants(c,w,h){
 c.save();c.scale(w/2048,h/240)
 const cream='#f7eadd',sea='#2b749d',navy='#232e4a',teal='#1c847b',pink='#dc4766',mango='#fac152'
 const leaf='#469466',sky='#a2d4d7',terracotta='#bd513e',hair='#423236'
 const rect=(color,x,y,a,b)=>{c.fillStyle=color;c.fillRect(x,y,a,b)}
 const oval=(color,x,y,r,s=r,a=0)=>{
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,s,a,0,Math.PI*2);c.fill()
 }
 const line=(color,x,y,X,Y,stroke)=>{
   c.strokeStyle=color;c.lineWidth=stroke;c.lineCap='round'
   c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 rect(cream,0,0,2048,240)
 for(let i=0;i<8;i++){
   const x=i*256
   oval([sky,navy,mango,teal,pink,sea,sky,mango][i],x+40,131,194,163,(i%3-1)*.52)
   for(let j=0;j<3;j++)oval(cream,x+j*38+14,11,18,26)
 }
 for(let j=0;j<2;j++){
   c.beginPath();c.moveTo(0,177+j*29)
   for(let x=0;x<2048;x+=256)c.bezierCurveTo(x+66,135+j*39,x+167,224+j*32,x+256,177+j*29)
   c.lineTo(2048,240);c.lineTo(0,240);c.closePath();c.fillStyle=j?sea:cream;c.fill()
 }
 function sprig(x,y,k){
   line(navy,x,y,x+13*k,y-86,5)
   for(let j=0;j<3;j++)for(const r of [-1,1])
     oval(j%2?leaf:teal,x+19*k*r+j*k*5,y-20-j*26,11,26,r*k*.94)
 }
 for(const x of [37,341,737,1029,1362,1764,2021])sprig(x,217,x%2?1:-1)
 function person(x,y,s,shirt,a,skin,hairColor){
   c.save();c.translate(x,y);c.scale(s,s)
   for(const i of [-1,1]){
     line(navy,i*9,108,i*(19+a*5),162,14)
     line(cream,i*(19+a*5),162,i*(19+a*5)+a*11,162,9)
   }
   oval(hairColor,0,23,29,25)
   rect(skin,-8,24,16,30)
   oval(skin,a*8,24,17,20)
   oval(hairColor,-a*4,7,23,12,-.22*a)
   oval(navy,14*a,23,2.1,2.8)
   line(cream,10*a,33,16*a,33,2.5)
   for(const i of [-1,1]){
     line(skin,i*18,61,i*43,87,12)
     line(skin,i*43,87,i*58,72,12)
   }
   rect(shirt,-23,54,46,61);oval(shirt,0,59,27,15)
   for(let j=0;j<3;j++)line(cream,-16,66+j*11,16,66+j*11,3.8)
   for(const i of [-1,1])line(navy,a*59,73,a*(59+i*11),97,3.8)
   rect(shirt===mango?pink:mango,a*59-18,95,36,37)
   oval(cream,a*59,113,6)
   c.restore()
 }
 for(const [j,x] of [85,298,518,898,1175,1319,1577,1842,1960].entries()){
   const s=[1.11,.88,1.089,.816,1.064,.91,1.073,.793,.974][j]
   person(x,225-s*162,s,[pink,mango,navy,teal,sea,cream,pink,mango,teal][j],j%2?-1:1,
     ['#eea579','#b96548','#e59667'][j%3],j%4?hair:terracotta)
 }
 for(const [x,y] of [[190,171],[632,132],[1468,136],[1683,178]]){
   for(let j=0;j<6;j++){
     const a=j*Math.PI/3
     oval(cream,x+Math.cos(a)*25,y+Math.sin(a)*25,17,14,a)
   }
   oval(mango,x,y,18)
 }
 for(let i=0;i<64;i++){
   const x=i*89%2048,y=(i*37)%120
   if(x%211>74)oval(i%3===0?pink:cream,x,y,2+i%4)
 }
 c.restore()
}

export function berries(c,w,h){
 c.save();c.scale(w/768,h/288)
 c.fillStyle='#414145';c.fillRect(0,0,768,288)
 function dot(col,x,y,r){
   c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()
 }
 for(let i=0;i<63;i++){
   const a=i*2.39997,r=14+17*Math.sqrt(i)
   const x=664+r*Math.cos(a),y=144+r*Math.sin(a)
   dot(['#e74f81','#f5ede7','#ed8ba7','#f9f7ee','#d73e6b'][i%5],x,y,5+(i*11)%9)
 }
 for(let i=0;i<11;i++)dot(i%2?'#e4658c':'#f1e6e1',96+i*33,47+22*Math.cos(i*.74),4+(i*7)%7)
 c.font='italic 53px Georgia';c.fillStyle='#fffbec';c.textAlign='left'
 c.fillText('la pimienta',31,142,379)
 c.fillStyle='#eb6994';c.font='italic bold 73px Georgia';c.fillText('rosa',179,211,219)
 c.restore()
}
