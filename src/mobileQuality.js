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
 let cpu=0,capped=0,maxPixels=Infinity,trial=0,retry=0,recover=0,promoted=-Infinity
 function clear(){elapsed=n=slow=cpu=capped=0}
 function suspend(){clear();last=good=bad=0}
 function sample(now,active,gameMs=Infinity,pixels=0){
   if(!active){suspend();return false}
   const dt=now-last,first=!last
   last=now
   if(first||dt<=0||dt>1000||now<next)return false
   elapsed+=dt;n++;cpu+=gameMs
   if(dt>41)slow++
   if(dt>=30.2&&dt<=35.2)capped++
   if(elapsed<4000)return false
   const mean=elapsed/n,locked=capped/n>.93&&mean>=32&&mean<=34.5
   // En ordenador, dos tandas por debajo de 49 imágenes/s justifican
   // aligerar Alta. A 30 estables o ya en Medio no se persiguen los 60.
   const down=mean>35||slow/n>.12||(!mobile&&stage<2&&!locked&&mean>20.4)
   const up=mean<18.8&&slow/n<.015
   const testPixels=!mobile&&stage===0&&maxPixels===Infinity&&pixels>2640000&&cpu<elapsed*.6&&now>=retry
   clear()
   // El tiempo fuera de JS solo es una pista. Si bajar los puntos no
   // mejora la cadencia, devolverlos antes de tocar efectos o sombras.
   if(trial){
     const worse=mean>trial*.94
     trial=0
     if(worse){maxPixels=Infinity;retry=now+120000;good=bad=0;return true}
   }
   good=up?good+1:0;bad=down?bad+1:0
   // Mobile never promotes itself into multisample HDR or large shadows.
   if(bad>=2&&stage<5){
     if(testPixels){
       // En monitores muy grandes se evita perder más de un cuarto del
       // ancho en una sola prueba.
       maxPixels=Math.max(2400000,Math.floor(pixels*.625))
       trial=mean
     }else stage++
     if(!mobile&&now-promoted<20000)recover=now+90000
   }
   else if(good>=5&&now>=recover){
     if(stage>(mobile?3:0))stage--
     else if(maxPixels<Infinity)maxPixels=Infinity
     else return false
     promoted=now
   }
   else return false
   next=now+(trial?1000:down?24000:8000);good=bad=0
   return true
 }
 return {get stage(){return stage},get maxPixels(){return maxPixels},sample,suspend}
}
