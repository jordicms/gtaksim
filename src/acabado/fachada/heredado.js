import {pieces,inserts} from '../../parcelasA/piezas.js'
import {woodwork} from '../../parcelasA/contraventanas.js'
import {locksmith} from '../../parcelasA/cerrajeria.js'
import {solana} from '../../parcelasA/solanas.js'
import {joinery} from '../../parcelasA/jambas.js'
import {lozenges} from '../../parcelasA/rombos.js'
import {perforations} from '../../parcelasA/bloquesCalados.js'
import {terraceRun} from '../../parcelasA/balconadas.js'
import {warehouse} from '../../parcelasA/lunas.js'
import {sunScreens} from '../../parcelasB3/celosias.js'
import {shades} from '../../parcelasA/torreta.js'
import {crown} from '../../parcelasB4/remates.js'
import {VARIO,HIERRO} from './carpinteria.js'
import {pano,LIBRETE} from './piezas.js'

// Piezas medidas que el acabado no rehace a su manera: contraventanas, rejas
// forjadas, frisos, tejadillos, toldos con faldón, celosías. Las sigue dibujando
// el mismo código de siempre, en el marco de la fachada, y aquí solo se les pone
// material. Se añade únicamente lo que se quita de la fachada antigua: lo que
// asoma más allá de lo que se aparta sigue en su sitio.
const GRUPOS=[
 [['shutters','lights','stoops','handrails','railPiers'],(p,a,f,t)=>woodwork(p,a,f,t)],
 [['squareGrids','rods','mouldings','numbers','cords','diamonds'],(p,a,f,t)=>locksmith(p,a,f,t)],
 [['skirt','cheek','flowers','vane'],(p,a,f,t)=>solana(p,a,f,t)],
 [['ashlar','valance','valances','bonnet','machines'],(p,a,f,t)=>joinery(p,a,f,t)],
 [['lozenges'],(p,a,f,t)=>lozenges(p,a,f,!t)],
 [['pierced'],(p,a,f,t)=>perforations(p,a,f.pierced,!t)],
 [['terraces'],(p,a,f,t)=>terraceRun(p,a,t,f.terraces)],
 [['warehouse'],(p,a,f,t)=>warehouse(p,a,f,!t)],
 [['sunScreens'],(p,a,f,t)=>sunScreens(p,a,f.sunScreens,!t)],
 [['sails'],(p,a,f)=>shades(p,a,f)],
 [['rosettes','diamante'],(p,a,f,t)=>crown(p,a,f,t)],
 [['overlays'],(p,a,f,t)=>{if(t)for(const [q,w,b,h,c,name,d=.094] of f.overlays)p.panel(c,a.at(q),b,d,w,h,name)}],
 [['friezes'],(p,a,f,t)=>{if(t)for(const [q,w,y,h,name] of f.friezes)p.repeat('#ffffff',a.at(q),y,.098,w,h,name,h<w?h:w,Math.max(1,Math.round(h/w)))}]
]
const HECHAS=['hoods','paves','panels','terraceRoom','blade']
export const hereda=spec=>GRUPOS.some(([ks])=>ks.some(k=>spec[k]))

// Qué es cada lámina pintada: barrotes, tela, teja… Lo demás, su color liso.
const REJAS=new Set(['barras','forja','tijera','reja','baranda','madera','escocia','trama','calado','celosia','remate','balaustre','rombos','floron','roseton','lazada'])
const OFICIO={tejas:['barro','#b5673f'],lona:['tela','#efe9da'],toldo:['tela'],rayas:['tela'],mallorquina:['lacado'],mallorquin:['lacado'],lamas:['lacado'],rejilla:['hierro','#6b6e6c'],
 vidrio:['lacado','#4f5f66'],carbon:['lacado','#3f4a50'],luna:['lacado','#4f5f66'],media:['yeso','#cfc8b8'],mate:['yeso','#b6c8c8'],azulejo:['lacado','#5d8a78'],alicatado:['lacado','#c9d3cf'],flor:['lacado','#d8d3bd'],
 ladrillo:['barro'],mamposteria:['piedra'],piedra:['piedra'],sillar:['piedra'],laja:['piedra'],travertino:['piedra'],talla:['yeso'],feston:['tela'],ojo:['yeso']}
// De qué lámina es un punto de la hoja de 2048 por 1024.
const sitios=Object.entries(inserts).map(([n,[slot,l,t,w,h]])=>{const i=pieces.indexOf(slot);return [n,i%8*256+l,Math.floor(i/8)*256+t,w,h]})
const nombreDe=(x,y)=>sitios.find(([,l,t,w,h])=>x>l&&x<l+w&&y>t&&y<t+h)?.[0]??pieces[Math.floor(y/256)*8+Math.floor(x/256)]

export function heredado(k,spec,m,dibujar=true){
 if(!hereda(spec))return 0
 const {a,mitad,fondo,arriba,atras,tienda}=m,{height,level}=a
 const dentro=([u,y,v])=>Math.abs(u)<=mitad+.03&&v<=fondo&&y<=height+arriba&&y>=(tienda?level-.13:-4)&&v>=(y>height-.06?-atras:-.03)
 let n=0
 const cara=(ps,o,lote=VARIO)=>{
   if(!ps.every(dentro))return
   n++;if(dibujar)k.cara(lote,ps,o)
 }
 const quad=(c,...ps)=>cara(ps,{c,de:'yeso'})
 function lamina(name,ps,c){
   if(!ps.every(dentro))return
   const [de,propio]=OFICIO[name]??['yeso'],[A,B,,D]=ps,o={c:c&&c!=='#ffffff'?c:propio??'#d9d2c4',de}
   if(REJAS.has(name)){
     // El paño de barrotes es recto: vale si la pieza lo es.
     n++;if(dibujar&&Math.abs(A[1]-B[1])<.02&&D[1]-A[1]>.05)pano(k,A,B,D[1]-A[1],name,c==='#ffffff'?'#33363a':c)
     return
   }
   if(name==='mallorquina'||name==='mallorquin'){const q=Math.max(2,Math.round((D[1]-A[1])/.07));o.uv=[[LIBRETE,0],[LIBRETE,0],[LIBRETE,q],[LIBRETE,q]]}
   if(name==='tejas'){o.c=propio;o.de='barro'}
   cara(ps,o)
 }
 const p=(u,y,v)=>[u,y,v]
 const panel=(c,u,y,z,w,h,name)=>{const ps=[p(u-w/2,y,z),p(u+w/2,y,z),p(u+w/2,y+h,z),p(u-w/2,y+h,z)];name?lamina(name,ps,c):quad(c,...ps)}
 const paint={quad,panel,
   repeat(c,u,y,z,w,h,name,unit=2.2,rows=1){
     // Un paño de barrotes o de lamas se sigue de punta a punta.
     if(!name||REJAS.has(name)||!OFICIO[name])return panel(c,u,y,z,w,h,name)
     const q=Math.max(1,Math.round(w/unit));for(let j=0;j<q;j++)for(let r=0;r<rows;r++)panel(c,u+w*((j+.5)/q-.5),y+h*r/rows,z,w/q,h/rows,name)
   },
   slab(c,u,y,w,h,d,back=0){
     const l=u-w/2,r=u+w/2,t=y+h,fino=w<.05&&d-back<.08
     quad(c,p(l,y,d),p(r,y,d),p(r,t,d),p(l,t,d))
     quad(c,p(l,y,back),p(l,y,d),p(l,t,d),p(l,t,back));quad(c,p(r,y,d),p(r,y,back),p(r,t,back),p(r,t,d))
     // Un barrote suelto no enseña ni la testa ni el dorso.
     if(fino)return
     quad(c,p(l,t,d),p(r,t,d),p(r,t,back),p(l,t,back));quad(c,p(l,y,back),p(r,y,back),p(r,y,d),p(l,y,d))
     if(Math.abs(back)>.02)quad(c,p(r,y,back),p(l,y,back),p(l,t,back),p(r,t,back))
   }}
 // Las piezas pintadas llegan en dos triángulos con su sitio en la lámina.
 let medio
 const laminas={tri(A,B,C,c,uv){
   // El primero de los dos: la base entera y un lado.
   if(!medio&&uv[1][0]===uv[2][0]&&uv[0][1]===uv[1][1]){medio={A,B,C,uv};return}
   if(!medio)return cara([A,B,C,C],{c,de:'barro'})
   const {A:P,B:Q,C:R,uv:q}=medio;medio=null
   lamina(nombreDe((q[0][0]+q[1][0])*1024,(2-q[0][1]-q[2][1])*512),[P,Q,R,C],c)
 }}
 const suyo={...spec,point:undefined};for(const q of HECHAS)delete suyo[q]
 const marco={...a,point:p}
 for(const [ks,f] of GRUPOS)if(ks.some(q=>spec[q]))f(paint,marco,suyo,k.fino?laminas:null)
 return n
}
