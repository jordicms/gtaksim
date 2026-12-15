import assert from 'node:assert/strict'

// Use the actual pads through touch events on a phone viewport. Rotation
// on foot uses the view pad. The outer ring of the other pad is a sprint.
export async function finger(page,dir,id=1,force=null){
 const pad=['up','down','right','left'].includes(dir)
 const walk=pad&&await page.locator('#hud.walking').count()>0
 const look=walk&&(dir==='left'||dir==='right')
 const target=pad?(look?'#lookStick':'#moveStick'):'[data-key="'+dir+'"]'
 const b=await page.locator(target).boundingBox()
 assert.ok(b,'Mando oculto '+target)
 const k=pad?b.width*(force??(walk&&!look?.233:.36)):0
 const x=b.x+b.width/2+(dir==='left'?-k:dir==='right'?k:0)
 const y=b.y+b.height/2+(dir==='up'?-k:dir==='down'?k:0)
 const visible=await page.evaluate(([selector,x,y])=>document.querySelector(selector).contains(document.elementFromPoint(x,y)),[target,x,y])
 assert.ok(visible,'Mando tapado '+target)
 return {x,y,id}
}
