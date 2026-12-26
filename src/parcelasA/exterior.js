import {DoubleSide,Mesh,MeshLambertMaterial} from 'three'
import {avenue} from '../avenue.js'
import {box,Surface} from '../art.js'
import {makeTiles} from './azulejos.js'
import {gardenSheet} from './jardin.js'
import {boundary} from './tapias.js'
import {indexPanels} from './paneles.js'
import {vivero} from '../acabado/piloto/zona.js'

// Three finishes for all streamed parcels. Each of the two garden
// atlases, and the untextured stone, always has the same alpha cut.
const finishes=new Map()
function finish(surface,root,map=null,alphaTest=0){
 let material=finishes.get(map)
 if(!material){
   material=new MeshLambertMaterial({map,vertexColors:true,side:DoubleSide,alphaTest})
   material.userData.sharedBlock=true
   if(alphaTest<.3)vivero.tapia?.(material)
   finishes.set(map,material)
 }
 const geometry=surface.geometry()
 if(!map)geometry.deleteAttribute('uv')
 indexPanels(geometry,true)
 const mesh=new Mesh(geometry,material)
 mesh.receiveShadow=mesh.castShadow=true
 root.add(mesh)
 return mesh
}

// Mossén Oliver. The high corner wall encloses a light well. Leave real
// apertures through the upper screen and the pierced terracotta panel.
function screen(row,b,trim,height){
 const {point,length:w,angle,screen}=row
 const y=height(...point(w/2))
 const white='#fbfaf4'
 function panel(c,l,r,bottom,top,d=.013,t=.185,small=false){
   const [x,z]=point((l+r)*.5,d+t*.5)
   const args=[c,x,y+(bottom+top)/2,z,r-l,top-bottom,t,angle]
   if(small)trim.add(box,...args)
   else b.block(...args)
 }
 const side=screen==='side'
 const start=side?.41:w-.97,end=side?1.427:w-.24
 if(side){
   const [l,r]=row.pass
   panel(white,0,l,-.48,3)
   panel(white,r,w,-.48,3)
   panel(white,l,r,2.47,3)
   panel('#b5aaa0',l,r,-.26,.051,.035,.317)
   for(const u of [l-.025,r+.025])panel('#adaba9',u-.022,u+.022,-.01,2.47,0,.121)
   panel('#806f59',l-.014,r+.014,2.47,2.505,.006,.173)
   panel('#656365',.274,.348,-.1,3,.004,.083)
 }else{
   panel(white,0,w,-.48,.99)
   panel(white,0,start,.99,3)
   panel(white,end,w,.99,3)
   for(let j=0;j<=6;j++){
     const x=start+(end-start)*j/6
     panel('#b4714f',x-.016,x+.016,.99,3,.055,.089)
   }
   for(let j=0;j<=17;j++)panel('#ac6745',start,end,.99+j*.115,1.017+j*.115,.043,.094)
 }
 panel(white,0,w,3,4.14)
 panel('#e2e0d9',0,w,3,3.126,0,.22)
 panel(white,0,start,4.14,5.75)
 panel(white,end,w,4.14,5.75)
 panel(white,0,w,5.75,6.51)
 panel('#dedbd0',0,w,6.51,6.586,0,.224)
}
export function exteriors(...a){for(const _ of cierres(...a));}
// Lo mismo, fila a fila, para repartirlo en varios cuadros.
export function* cierres(rows,b,trim,height,root,forest,foliage,props){
 const tiles=new Surface(),stone=new Surface(),garden=new Surface()
 const palms=rows.some(t=>t.palms)?avenue(null,height,props,null,b):null
 for(const row of rows){
   for(const [u,d,h,size] of row.palms||[])palms.palm(...row.point(u,d),h,size)
   if(row.screen)screen(row,b,trim,height)
   else boundary(row,{b,trim,height,forest,foliage,props,tiles,stone,garden})
   yield
 }
 if(stone.p.length)finish(stone,root).name='Fincas · fábrica'
 if(garden.p.length)finish(garden,root,gardenSheet(),.321).name='Fincas · jardín'
 if(tiles.p.length)finish(tiles,root,makeTiles(),.2).name='Fincas · aparejos, verjas y puertas'
}
