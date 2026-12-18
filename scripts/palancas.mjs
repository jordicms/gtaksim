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
 // The pad is centred where the thumb lands and its travel is set in
 // touch.js. The force keeps its former meaning: .323 is a full tilt.
 const reach=Math.min(64,Math.max(40,b.width*.46))
 const k=pad?reach*(force??(walk&&!look?.233:.36))/.323:0
 const cx=b.x+b.width/2,cy=b.y+b.height/2
 const x=cx+(dir==='left'?-k:dir==='right'?k:0)
 const y=cy+(dir==='up'?-k:dir==='down'?k:0)
 const visible=await page.evaluate(([selector,x,y])=>document.querySelector(selector).contains(document.elementFromPoint(x,y)),[target,cx,cy])
 assert.ok(visible,'Mando tapado '+target)
 const point={x,y,id}
 if(pad)origins.set(point,{x:cx,y:cy,id})
 return point
}
const origins=new WeakMap()
// Rest the thumb on the pad and then slide it, as a player does.
export async function press(cdp,...touchPoints){
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:touchPoints.map(p=>origins.get(p)||p)})
 if(touchPoints.some(p=>origins.has(p)))await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints})
}
