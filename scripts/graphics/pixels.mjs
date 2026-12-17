import {createHash} from 'node:crypto'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'

// Fixed simulation and camera. Keep PNGs outside the report. Compare
// decoded pixels even if the two browser encoders produce different bytes.
export function pixels(dir){
 const baseline=new Map()
 return async function pair(page,id,mode,original,repeat=false){
   const {png,...frame}=await page.evaluate(id=>probe.sample(id,0,24),id)
   const image=Buffer.from(png.split(',')[1],'base64')
   const key=mode+'-'+id
   if(dir){
     await mkdir(dir,{recursive:true})
     await writeFile(join(dir,key+(original?'-base':repeat?'-control':'-rama')+'.png'),image)
   }
   const hash=createHash('sha256').update(image).digest('hex')
   const row={id,hash,...frame}
   if(original)baseline.set(key,{png,frame})
   else{
     const source=baseline.get(key)
     assert.deepEqual(frame.pose,source.frame.pose)
     assert.deepEqual(frame.camera,source.frame.camera)
     assert.deepEqual(frame.buffer,source.frame.buffer)
     row.difference=await page.evaluate(async pair=>{
       const pixels=await Promise.all(pair.map(async data=>{
         const img=new Image()
         img.src=data
         await img.decode()
         const c=document.createElement('canvas')
         c.width=img.width;c.height=img.height
         const ctx=c.getContext('2d')
         ctx.drawImage(img,0,0)
         return ctx.getImageData(0,0,c.width,c.height).data
       }))
       const [a,b]=pixels
       let delta=0,changed=0,max=0
       for(let i=0;i<a.length;i+=4){
         const r=Math.abs(a[i]-b[i]),g=Math.abs(a[i+1]-b[i+1]),v=Math.abs(a[i+2]-b[i+2])
         const d=Math.max(r,g,v)
         delta+=r+g+v
         max=Math.max(max,d)
         if(d)changed++
       }
       return {count:a.length/4,changed,max,mae:delta/(a.length*.75)}
     },[source.png,png])
     baseline.delete(key)
   }
   console.log(id,frame.calls,frame.triangles,original?hash.slice(0,12):row.difference)
   return row
 }
}
