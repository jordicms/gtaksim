import {texture} from './art.js'
import {streetPlates} from './streetPlates.js'

const white='#fbfaf3',black='#171922',red='#cb332d',lemon='#ffdc30',blue='#2153a4'
// The sky between the metal letters and the openwork of the balcony
// is cut out of the same sheet. A single two-sided plane also gives
// the correct backwards lettering when viewed from the terrace.
export function kartSigns(view){
 const tiles={
   high:[0,0,768,256],gate:[768,0,256,84],changing:[768,84,256,84],exit:[768,168,256,88],
   clock:[0,256,384,394],flag:[384,256,256,200],club:[640,256,384,200],
   rail:[384,456,640,194],banner:[0,650,512,146],wide:[512,650,512,146],
   boxes:[0,796,512,100],pit:[512,796,512,100],grid:[0,896,256,128],
   fares:[256,896,256,128],coffee:[512,896,256,128],pennant:[768,896,256,128]
 }
 const sheet=texture(c=>{
   c.textAlign='center';c.textBaseline='middle'
   const r=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   const word=(color,font,x,y,w,text,outline=false)=>{
     c.font=font
     if(outline){
       c.strokeStyle=black;c.lineJoin='round';c.lineWidth=7;c.strokeText(text,x+2,y+2,w)
       c.strokeStyle=white;c.lineWidth=3;c.strokeText(text,x,y,w)
     }
     c.fillStyle=color;c.fillText(text,x,y,w)
   }
   function checks(x,y,w,h,n,m){
     for(let i=0;i<n;i++)for(let j=0;j<m;j++)r((i+j)%2?white:black,x+i*w/n,y+j*h/m,w/n+.3,h/m+.3)
   }
   word(lemon,'italic 1000 163px Arial',384,85,689,'GoKarts',true)
   word(red,'italic 1000 92px Arial',384,205,731,'Karting Benikarts',true)
   r(white,768,0,256,256)
   for(const [j,l] of ['ENTRADA','VESTUARIO','SALIDA'].entries())
     word(black,'900 43px Arial',896,46+j*84,222,l)
   r('#181b1c',0,256,384,394)
   word(white,'italic bold 40px Arial',192,291,340,'BENIKARTS')
   word('#a9c5cd','bold 23px monospace',192,337,345,'POS   KART    VUELTA')
   for(const [j,n] of [14,3,11,9,7,5].entries()){
     r(j%2?'#242629':'#313639',12,358+j*46,360,44)
     word(j===0?lemon:'#ffa446','bold 34px monospace',192,382+j*46,354,
       '0'+(j+1)+'    '+String(n).padStart(2,'0')+'    '+['52.706','53.425','53.887','54.991','55.202','56.745'][j])
   }
   checks(384,256,256,200,7,5)
   r(blue,640,256,384,200)
   checks(640,420,384,36,22,2)
   word(lemon,'italic 900 126px Arial',828,345,336,'BK')
   // Six long pill-shaped cuts flank the open BK monogram.
   r(black,384,456,640,194)
   c.globalCompositeOperation='destination-out'
   for(let j=0;j<4;j++)for(const x of [421,808]){
     r(white,x,480+j*41,168,24)
     for(const i of [x,x+168]){c.beginPath();c.arc(i,492+j*41,12,0,Math.PI*2);c.fill()}
   }
   word(white,'italic 900 146px Arial',701,558,177,'BK')
   c.globalCompositeOperation='source-over'
   for(const [j,bg] of [white,red].entries()){
     const x=j*512
     r(bg,x,650,512,146)
     checks(x,652,82,143,4,7)
     word(j?white:red,'italic 900 80px Arial',x+299,732,389,'BENIKARTS')
     r(j?blue:lemon,x,796,512,100)
     word(j?white:black,'900 54px Arial',x+256,850,473,j?'KARTING · BENICÀSSIM':'BOXES   ›   SALIDA')
   }
   checks(0,896,256,128,10,5)
   r(black,256,896,256,128)
   word(lemon,'bold 25px Arial',384,923,233,'TANDAS')
   for(const [i,t] of ['ADULTO     JUNIOR','INFANTIL   BIPLAZA'].entries())
     word(white,'bold 20px Arial',384,969+i*32,224,t)
   r(white,512,896,256,128)
   word(red,'italic bold 51px Georgia',640,952,223,'Café-Bar')
   r(blue,768,896,256,128)
   r(lemon,768,976,256,22)
   word(white,'italic bold 46px Arial',896,940,230,'GoKarts')
 },1024)
 const signs=streetPlates(view,sheet,name=>tiles[name])
 return {panel:signs.panel,finish:()=>{signs.flush().material.alphaTest=.47}}
}
