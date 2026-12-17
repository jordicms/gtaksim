import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {launch} from './browser.mjs'
import {collection,prototype} from '../../src/graphics/assets/collection.js'

const dir=process.env.BRISA_CAPTURAS
if(!dir)throw Error('Indica dónde guardaste las capturas con BRISA_CAPTURAS')
const browser=await launch()
try{
 const page=await browser.newPage({viewport:{width:1664,height:1074}})
 await page.context().setOffline(true)
 const columns=[['actual','Brisa actual'],['propio','Prototipo Brisa'],['real','v2 semirrealista'],['low','v2 low-poly']]
 const rows=Object.keys(prototype)
 const names=process.argv.slice(2)
 for(const key of names.length?names:rows){
   if(!rows.includes(key))throw Error('Modelo desconocido '+key)
   const images=await Promise.all(columns.map(async([suffix,title],i)=>{
     const data=await readFile(join(dir,key+'-'+suffix+'.jpg'))
     return '<section><img src="data:image/jpeg;base64,'+data.toString('base64')+'"><span><i>0'+(i+1)+'</i>'+title+'</span></section>'
   }))
   await page.setContent(`<!DOCTYPE html><html lang="es"><meta charset="utf-8">
     <title>Brisa · ${collection[key].label}</title>
     <style>
       *{box-sizing:border-box}
       body{margin:0;padding:24px 24px 18px;font:24px system-ui;color:#fff9e9;background:#082e35}
       header,footer{display:flex;align-items:center;justify-content:space-between}
       header{margin:0 6px 21px;height:53px;font-size:33px;font-weight:650}
       small,footer,i{font-size:19px;color:#a6e2d7;font-weight:540}
       b{letter-spacing:.13em;color:#ffbc5f;margin-right:28px;font-size:24px}
       main{display:grid;grid-template-columns:1fr 1fr;gap:12px}
       section{position:relative;overflow:hidden;border-radius:12px}
       img{display:block;width:100%;height:auto}
       span{position:absolute;top:15px;left:15px;padding:8px 17px;border-radius:7px;background:#062933e8;font-weight:560}
       i{font-style:normal;color:#ffbc5f;margin-right:14px}
       footer{margin:13px 6px 0}
     </style>
     <header><div><b>BRISA</b>${collection[key].label}</div><small>Benicàssim &nbsp; / &nbsp; Laboratorio gráfico</small></header>
     <main>${images.join('')}</main>
     <footer><span style="all:unset">Capturas del motor · Perfil Alto · 10:50</span> Misma cámara, luz y escala en metros</footer>
   </html>`)
   await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())))
   await page.screenshot({path:join(dir,key+'-comparativa.jpg'),type:'jpeg',quality:94,fullPage:true})
   console.log(key)
 }
 await page.close()
}finally{await browser.close()}
