// Pinta el suelo de la llegada con el mapa del juego y la ortofoto del
// PNOA que ya usa la avioneta. Solo hace falta repetirlo si cambia mucho
// el callejero:  node scripts/llegada-suelo.mjs
import {readFile,writeFile} from 'node:fs/promises'
import {build} from 'esbuild'
import {browse} from './bici-pagina.mjs'
import {ground,patch} from '../src/llegada/marco.js'

const source=`
import {landColour} from './region.js'
import {lineX} from './geo.js'
window.paint=(map,photo,{box:[x0,z0,x1,z1],size:[w,h]},detail)=>{
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 const c=canvas.getContext('2d',{alpha:false}),scale=w/(x1-x0)
 c.setTransform(scale,0,0,h/(z1-z0),-x0*scale,-z0*h/(z1-z0))
 c.lineJoin=c.lineCap='round'
 c.fillStyle=detail?'#b7b1a4':'#a9aa7c';c.fillRect(x0,z0,x1-x0,z1-z0)
 const trace=p=>{c.beginPath();for(const [x,z] of p)c.lineTo(x,z)}
 const fill=(p,color)=>{trace(p);c.closePath();c.fillStyle=color;c.fill()}
 const line=(p,width,color)=>{trace(p);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 for(const [k,p] of [...map.surfaces,...(map.yards||[])]){const color=landColour(k,p);if(color)fill(p,color)}
 for(const p of map.parks)fill(p,'#7d9a51')
 const roads=()=>{
   for(const r of map.roads)line(r.p,r.w+(detail?4.4:2),detail?'#cdbfa6':'#cabda6')
   for(const r of map.roads)line(r.p,r.walk?Math.max(1.4,r.w*.8):r.w,r.walk?(r.kind==='cycleway'?'#a65a48':'#d9ccb4'):'#77787a')
   if(detail)for(const r of map.roads)if(!r.walk&&!r.one&&r.w>5){c.setLineDash([2.4,3.2]);line(r.p,.22,'#e8e6dc');c.setLineDash([])}
 }
 if(!detail){
   c.globalAlpha=.8;c.drawImage(photo,-3664,-3992,6144,12288);c.globalAlpha=1
 }
 roads()
 for(const p of map.pools)fill(p,'#4fb3c6')
 // La costa la dibuja el mar: aquí solo se prolonga la arena.
 trace([]);c.beginPath();c.moveTo(x1+50,z0)
 for(let z=z0;z<=z1;z+=8)c.lineTo(lineX(map.shore,z)-18,z)
 c.lineTo(x1+50,z1);c.closePath();c.fillStyle='#e3d3b0';c.fill()
 return canvas.toDataURL('image/webp',detail?.62:.55)
}`
const code=(await build({stdin:{contents:source,resolveDir:'src',loader:'js'},bundle:true,write:false,target:'es2022'})).outputFiles[0].text
const browser=await browse()
try{
 const page=await browser.newPage()
 await page.setContent('<!doctype html>')
 await page.addScriptTag({content:code})
 const photo='data:image/webp;base64,'+(await readFile('assets/huerta.webp')).toString('base64')
 for(const [target,detail] of [[ground,false],[patch,true]]){
   const url=await page.evaluate(async({map,photo,target,detail})=>{
     const image=new Image();image.src=photo;await image.decode()
     return paint(map,image,target,detail)
   },{map:JSON.parse(await readFile('data/benicassim.json','utf8')),photo,target,detail})
   const bytes=Buffer.from(url.split(',')[1],'base64')
   await writeFile('assets/'+target.file,bytes);console.log(target.file,bytes.length)
 }
}finally{await browser.close()}
