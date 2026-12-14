import {subjects} from './photos.js'

const key='brisa-villas-1'
const quality=[.91,.79,.64]
const max=390000
function valid(entry){
 return Number.isInteger(entry?.minute)&&entry.minute>=0&&entry.minute<1440&&typeof entry.print==='boolean'&&
   typeof entry.jpg==='string'&&entry.jpg.length<=max&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(entry.jpg)
}
function time(card){
 const m=card.minute
 return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
}
function label(card){
 return (card.print?'Ilustración':'Foto 3D')+' · '+time(card)
}
const number=i=>String(i+1).padStart(2,'0')
export function albumBook(){
 let stored
 try{stored=JSON.parse(localStorage.getItem(key))}catch{}
 const cards=subjects.map((_,i)=>valid(stored?.[i])?stored[i]:null)
 let saved=true
 function add(i,canvas,minute,print){
   if(!Number.isInteger(i)||i<0||i>=cards.length)return false
   let jpg
   for(const q of quality){
     jpg=canvas.toDataURL('image/jpeg',q)
     if(jpg.length<=max)break
   }
   const next={jpg,minute:Math.floor(minute%1440),print}
   if(!valid(next))return false
   cards[i]=next
   try{localStorage.setItem(key,JSON.stringify(cards));saved=true}catch{saved=false}
   return true
 }
 function fill(group){
   const count=cards.filter(Boolean).length
   group.replaceChildren()
   subjects.forEach(({name},i)=>{
     const card=cards[i],link=document.createElement(card?'a':'div')
     if(card){
       link.href=card.jpg;link.download='Brisa-'+name.replaceAll(' ','-')+'.jpg'
       link.setAttribute('aria-label','Descargar '+name+' · '+label(card))
       const image=new Image()
       image.alt=name;image.src=card.jpg
       link.append(image)
     }
     const title=document.createElement('b'),detail=document.createElement('small')
     title.textContent=name;detail.textContent=card?label(card)+'  ↓':number(i)+' · Pendiente'
     link.append(title,detail)
     group.append(link)
   })
   return {count,saved,full:count===cards.length}
 }
 async function sheet(){
   if(!cards.every(Boolean))return
   const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
   const images=await Promise.all(cards.map(async card=>{
     const image=new Image();image.src=card.jpg;await image.decode()
     return image
   }))
   canvas.width=1968;canvas.height=1712
   const ink='#143342',paper='#fbf1d9',orange='#d65637',green='#136b71'
   function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
   function text(value,x,y,font,color=ink){c.font=font;c.fillStyle=color;c.fillText(value,x,y)}
   box(0,0,1968,1712,paper);box(64,53,1840,4,ink)
   text('Benicàssim',64,155,'bold 100px Georgia')
   text('ÁLBUM DE LAS VILLAS',720,151,'bold 32px Arial',green)
   c.textAlign='right';text('BRISA',1904,154,'italic 1000 88px Arial',ink);c.textAlign='left'
   for(let j=0;j<3;j++){
     c.beginPath()
     for(let i=0;i<176;i++)c.lineTo(1420+i,96+17*j+Math.cos(i*.085)*9)
     c.lineWidth=7;c.strokeStyle=j===0?orange:green;c.stroke()
   }
   subjects.forEach(({name},i)=>{
     const x=64+(i%2)*940,y=202+Math.floor(i/2)*714
     c.drawImage(images[i],x,y,900,600)
     text(number(i),x,y+660,'bold 32px Arial',orange)
     text(name,x+68,y+660,'bold 42px Georgia')
     c.textAlign='right';text(label(cards[i]),x+900,y+657,'bold 26px Arial',green);c.textAlign='left'
   })
   box(64,1624,1840,3,ink)
   text('PASSEIG DE BERNAT ARTOLA    /    PASSEIG DE PILAR COLOMA    /    VORAMAR',64,1672,'bold 20px Arial')
   c.textAlign='right'
   text('Brisa · © OpenStreetMap · D. G. del Catastro · Mapzen',1904,1672,'20px Arial')
   const blob=await new Promise(resolve=>canvas.toBlob(resolve))
   if(!blob)throw Error('PNG')
   const a=document.createElement('a')
   a.href=URL.createObjectURL(blob);a.download='Brisa-Album-de-las-villas.png';a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 return {add,fill,sheet,get saved(){return saved},get:i=>cards[i]}
}
