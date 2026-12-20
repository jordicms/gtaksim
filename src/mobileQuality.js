// Fixed Eco and High stay selectable. Auto only moves one rung at a time.
// The foreground radius is never smaller than Eco, even in Stable.
export const stages=['alto','sin efectos','medio','eco amplio','eco','estable']
export function settings(stage,mobile){
 const high=stage<3
 const ground=stage===3?{draw:292,load:365,keep:440,detail:115}:
   stage===5?{draw:205,load:268,keep:320,detail:95}:null
 return {id:stage===2?'medio':high?'alto':'eco',ground,high,
   shadows:stage<=1?2048:stage===2?1024:0,
   post:stage===0,samples:mobile?2:4,stable:stage===5}
}
export function qualityController(mobile){
 let stage=mobile?4:0,last=0,elapsed=0,n=0,slow=0,good=0,bad=0,next=0
 function clear(){elapsed=n=slow=0}
 function suspend(){clear();last=good=bad=0}
 function sample(now,active){
   if(!active){suspend();return false}
   const dt=now-last
   last=now
   if(dt<=0||dt>1000||now<next)return false
   elapsed+=dt;n++
   if(dt>41)slow++
   if(elapsed<4000)return false
   const down=elapsed/n>35||slow/n>.12
   const up=elapsed/n<18.8&&slow/n<.015
   clear()
   good=up?good+1:0;bad=down?bad+1:0
   // Mobile never promotes itself into multisample HDR or large shadows.
   if(bad>=2&&stage<5)stage++
   else if(good>=5&&stage>(mobile?3:0))stage--
   else return false
   next=now+(down?24000:8000);good=bad=0
   return true
 }
 return {get stage(){return stage},sample,suspend}
}
