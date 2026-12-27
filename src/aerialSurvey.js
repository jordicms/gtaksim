import * as T from 'three'
import survey from '../data/cubiertas.json' with {type:'json'}
import {installSurvey,roofSheet} from './roofPlan.js'

// No second map, server or network dependency in the offline edition.
// Large aerial images are decoded on boarding, not on the loading screen.
export function aerialSurvey(map,small,canvas){
 const valid=installSurvey(map.buildings,survey)
 const roofs={value:null},amount={value:0},layer={value:0}
 let started=false,fields,terrain
 function load(src,w,h,chica,assign){
   const image=new Image()
   image.decoding='async'
   image.src=src
   image.decode().then(()=>{
     // El móvil baja las suyas, ya a su tamaño; el archivo suelto lleva las grandes.
     const {naturalWidth:W,naturalHeight:H}=image
     if(W===w&&H===h||small&&W===chica[0]&&H===chica[1])assign(image)
   }).catch(()=>{}) // A missing image leaves the vector chart in place.
 }
 function apply(){
   if(!fields||!terrain)return
   const c=terrain.image.getContext('2d')
   c.save();c.resetTransform();c.globalAlpha=.83
   c.drawImage(fields,0,0,c.canvas.width,c.canvas.height);c.restore()
   terrain.needsUpdate=true
   layer.value=1;fields=null
   if(canvas)canvas.dataset.fields='ready'
 }
 function start(){
   if(started||!valid)return
   started=true
   load(window.roofPack||(small?'./cubiertas-movil.webp':'./cubiertas.webp'),roofSheet,roofSheet,[roofSheet/2,roofSheet/2],image=>{
     const side=small?roofSheet/2:roofSheet
     const c=document.createElement('canvas')
     c.width=c.height=side
     c.getContext('2d',{alpha:false}).drawImage(image,0,0,side,side)
     const photo=new T.CanvasTexture(c)
     photo.colorSpace=T.NoColorSpace;photo.name='Cubiertas del PNOA'
     photo.flipY=false
     roofs.value=photo;amount.value=1
     if(canvas)canvas.dataset.roofs=String(side)
   })
   load(window.fieldPack||(small?'./huerta-movil.webp':'./huerta.webp'),2048,4096,[768,1536],image=>{fields=image;apply()})
   window.fieldPack=window.roofPack=null
 }
 return {roofs,amount,layer,start,trees:valid?survey.trees:[],attach(chart){terrain=chart;apply()}}
}
