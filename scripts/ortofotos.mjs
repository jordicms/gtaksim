// Offline importer for derived data only. Coordinates are projected with
// exactly the same local approximation as the map, including the 49° yaw.
// Obra derivada de PNOA MA · CC BY 4.0 scne.es
import {execFileSync} from 'node:child_process'
import {readFileSync,existsSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
import {bearing} from '../src/geo.js'

const c=Math.cos(bearing),s=Math.sin(bearing)
export const eastNorth=([x,z])=>[x*c-z*s,-x*s-z*c]
export const metres=1500
export function serviceUrl([i,j,res]){
 const e=i*metres,n=j*metres,px=metres/res
 const bbox=[40.04734+n/111036,.06961+e/85335,40.04734+(n+metres)/111036,.06961+(e+metres)/85335].map(x=>x.toFixed(9)).join(',')
 return 'https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:4326&BBOX='+bbox+'&WIDTH='+px+'&HEIGHT='+px+'&FORMAT=image/jpeg'
}
export function photography(dir,tiles,options){
 const files=new Map()
 mkdirSync(dir,{recursive:true})
 for(const tile of tiles){
   const [i,j,res,hash]=tile,name='pnoa-'+i+'_'+j+'_'+res+'.jpg',file=join(dir,name)
   if(!existsSync(file)&&options.includes('--descargar')){
     execFileSync('curl',['-fLsS','--proto','=https',serviceUrl(tile),'-o',file])
   }
   if(!existsSync(file)&&options.includes('--muestra'))continue
   const signature=createHash('sha256').update(readFileSync(file)).digest('hex')
   if(hash&&hash!==signature)throw Error('El IGN ha actualizado '+name+'. Comprueba la fecha y la fuente de las nuevas tomas.')
   const size=metres/res,bytes=execFileSync('magick',[file,'-depth','8','rgb:-'],{maxBuffer:3*size*size+1024})
   if(bytes.length!==3*size*size)throw Error(name)
   files.set(i+j*100,{i,j,size,res,bytes})
 }
 return function rgb(u,v){
   const i=Math.floor(u/metres),j=Math.floor(v/metres)
   const photo=files.get(i+100*j)
   if(!photo)return 0
   const {size,res,bytes}=photo
   const offset=3*(Math.floor((u-i*metres)/res)+size*(size-1-Math.floor((v-j*metres)/res)))
   return bytes[offset]*65536+bytes[offset+1]*256+bytes[offset+2]
 }
}
export function encodeSheet(name,data,width,height,quality=81){
 const bytes=execFileSync('cwebp',['-quiet','-q',String(quality),'-m','6','-o',name,'--','-'],{
   input:Buffer.concat([Buffer.from('P6\n'+width+' '+height+'\n255\n'),data]),maxBuffer:64*1024*1024})
 return bytes
}
