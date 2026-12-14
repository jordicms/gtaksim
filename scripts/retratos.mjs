// Shared by the local album and the quick-start guide.
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {fleet} from '../src/vehicles.js'

export const scenes=[
 ['mohino',2.4],['centro',-2.61],['horquilla',2.34],['parada',-2.36]
]
// Compose a front three-quarter view using only the stock orbital camera.
export async function captureCars(portraits){
 const images=[]
 const executablePath=process.env.BRISA_CHROME
 const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
 try{
   const page=await browser.newPage({viewport:{width:1440,height:810},deviceScaleFactor:1})
   const errors=[]
   page.on('pageerror',err=>errors.push(String(err)))
   await page.context().setOffline(true)
   for(const [i,car] of fleet.entries()){
     const url=pathToFileURL('Brisa.html'),[vista,angle]=scenes[i]
     url.searchParams.set('vista',vista);url.searchParams.set('coche',car.id)
     await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:65000})
     await page.waitForSelector('#load',{state:'hidden',timeout:65000})
     await page.waitForSelector('#view')
     await page.waitForTimeout(1400)
     assert.ok((await page.textContent('#carKey')).includes(car.name))
     await page.mouse.move(755,350)
     await page.mouse.down()
     await page.mouse.move(755-angle/.008,320,{steps:10})
     await page.mouse.up()
     await page.waitForTimeout(730)
     const path=portraits&&join(portraits,car.id+'.jpg')
     images.push(await page.screenshot({type:'jpeg',path,quality:94,style:'#hud{display:none!important}'}))
     if(path)console.log(path)
   }
   assert.deepEqual(errors,[])
 }finally{await browser.close()}
 return images
}
