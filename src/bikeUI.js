// Ayudas de la primera vez, rótulos del panel y sonidos de la bici.
const tipsKey='brisa-bici-1'
const wording={
 teclado:['<b>W</b> pedalear · <b>A</b> <b>D</b> girar · <b>S</b> frenar','<b>Mayús</b> ponerse de pie · <b>H</b> timbre','<b>Espacio</b> y girar para derrapar · <b>C</b> cámara · <b>E</b> bajar'],
 dedos:['<b>Mantén el dedo</b> para pedalear y deslízalo a los lados para girar','<b>Desliza hacia abajo</b> para frenar y hacia arriba para ponerte de pie','Con el <b>segundo pulgar</b> miras alrededor'],
 mando:['<b>RT</b> pedalear · <b>palanca</b> girar · <b>LT</b> frenar','<b>A</b> ponerse de pie · <b>X</b> timbre','<b>B</b> y girar para derrapar · <b>LB</b> cámara · <b>Y</b> bajar']
}
// Cada ayuda se va cuando se ha hecho lo que explica o cuando ya cansa.
export function bikeTips(box,coarse){
 let step=0,clock=0,turned=false,shown=''
 try{if(localStorage.getItem(tipsKey))step=3}catch{}
 const finish=()=>{step=3;try{localStorage.setItem(tipsKey,'1')}catch{}}
 return {
   get done(){return step>2},
   close:finish,
   update(s,dt,input,pad,busy){
     if(step>2||busy||!s.riding()||s.foot){
       if(!box.hidden)box.hidden=true
       shown='';return
     }
     clock+=dt
     turned||=Math.abs(s.steer)>.4&&s.speed>1
     const moving=s.speed>4.5
     const next=step===0?moving&&turned&&clock>3||clock>16:
       step===1?(input.run&&moving||s.t-s.ride.bell<1)&&clock>2||coarse&&input.down&&clock>3||clock>9:clock>7
     if(next){step++;clock=0}
     if(step>2){finish();box.hidden=true;return}
     const text=wording[pad?'mando':coarse?'dedos':'teclado'][step]
     if(text!==shown){box.innerHTML='<span>'+text+'</span>';shown=text}
     box.hidden=false
   }
 }
}
export function bikeGear(s){
 const v=s.speed,r=s.ride
 if(r.drift>.45)return 'Derrapando'
 if(s.braking&&v>.3)return 'Frenando'
 if(v<-.1)return 'Marcha atrás'
 if(r.standing>.5)return 'De pie'
 return v<.14?'Pie a tierra':r.pedalling?'Pedaleando':'Rodando'
}

// Timbre de dos golpes y tres armónicos, hecho con osciladores.
export function chime(ctx,at=ctx.currentTime){
 for(const [delay,level] of [[0,1],[.115,.72]])for(const [hz,gain,fall] of [[2240,.105,.62],[3370,.052,.4],[5860,.022,.2]]){
   const o=ctx.createOscillator(),g=ctx.createGain(),t=at+delay
   o.frequency.value=hz;g.gain.setValueAtTime(.0001,t)
   g.gain.exponentialRampToValueAtTime(gain*level,t+.004)
   g.gain.exponentialRampToValueAtTime(.0001,t+fall)
   o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+fall+.05)
 }
}
// Cómo suena cada suelo: tono y anchura del ruido, volumen, y golpes por
// metro que marcan juntas o adoquines, con su profundidad.
const rolling={
 asfalto:{hz:330,q:.5,level:.03,joints:0,depth:0},hormigon:{hz:440,q:.6,level:.042,joints:.28,depth:.3},
 baldosa:{hz:620,q:.8,level:.07,joints:2.5,depth:.75},adoquin:{hz:270,q:.7,level:.24,joints:7.5,depth:.85},
 tierra:{hz:1150,q:.45,level:.05,joints:1.3,depth:.3},arena:{hz:1900,q:.4,level:.034,joints:0,depth:0},
 escalera:{hz:240,q:.9,level:.2,joints:3,depth:.9}
}
// Rueda libre, rodadura, frenos y aire. Un bucle de ruido de un segundo.
export function bikeSound(ctx){
 const noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),data=noise.getChannelData(0)
 for(let i=0,seed=7;i<data.length;i++){seed=seed*16807%2147483647;data[i]=seed/1073741823.5-1}
 const source=ctx.createBufferSource();source.buffer=noise;source.loop=true;source.start()
 const band=(type,q)=>{
   const filter=ctx.createBiquadFilter(),gain=ctx.createGain()
   filter.type=type;filter.Q.value=q;gain.gain.value=0
   source.connect(filter).connect(gain);return {filter,gain}
 }
 const air=band('bandpass',.6),road=band('bandpass',.6),pads=band('bandpass',5)
 air.gain.connect(ctx.destination);pads.gain.connect(ctx.destination);pads.filter.frequency.value=2350
 // Las juntas suben y bajan el volumen de la rodadura.
 const beat=ctx.createGain(),joint=ctx.createOscillator(),depth=ctx.createGain()
 joint.type='triangle';depth.gain.value=0;joint.connect(depth).connect(beat.gain);joint.start()
 road.gain.connect(beat).connect(ctx.destination)
 const ratchet=ctx.createOscillator(),clip=ctx.createBiquadFilter(),click=ctx.createGain()
 ratchet.type='sawtooth';clip.type='highpass';clip.frequency.value=2100;click.gain.value=0
 ratchet.connect(clip).connect(click).connect(ctx.destination);ratchet.start()
 // Golpe seco de la rueda y tintineo de la cadena.
 function thud(force,t){
   const o=ctx.createOscillator(),g=ctx.createGain(),chain=ctx.createBufferSource(),f=ctx.createBiquadFilter(),c=ctx.createGain()
   o.frequency.setValueAtTime(118,t);o.frequency.exponentialRampToValueAtTime(52,t+.09)
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05+.17*force,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.14)
   o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.16)
   chain.buffer=noise;f.type='bandpass';f.frequency.value=3100;f.Q.value=2.5
   c.gain.setValueAtTime(.0001,t);c.gain.exponentialRampToValueAtTime(.012+.05*force,t+.012);c.gain.exponentialRampToValueAtTime(.0001,t+.1)
   chain.connect(f).connect(c).connect(ctx.destination);chain.start(t,force*.7,.12)
 }
 let hits=null,last=-1
 return s=>{
   const t=ctx.currentTime,on=s.riding()&&!s.foot&&!s.flight,v=on?Math.abs(s.speed):0,r=s.ride
   const skid=on?r.drift*Math.min(1,v/4):0,floor=rolling[r.ground]||rolling.asfalto
   air.filter.frequency.setTargetAtTime(skid>.2?1500:260+v*52,t,.05)
   air.gain.gain.setTargetAtTime(v<.2?0:.003+.00012*v*v+skid*.05,t,.07)
   const pace=Math.min(1,v/7)
   road.filter.frequency.setTargetAtTime(floor.hz*(.75+.35*pace),t,.06);road.filter.Q.setTargetAtTime(floor.q,t,.06)
   road.gain.gain.setTargetAtTime(v<.15?0:floor.level*(.15+.85*pace),t,.06)
   beat.gain.setTargetAtTime(1-floor.depth*.5,t,.06)
   depth.gain.setTargetAtTime(floor.joints?floor.depth*.5:0,t,.06)
   joint.frequency.setTargetAtTime(Math.max(.5,v*floor.joints),t,.04)
   pads.gain.gain.setTargetAtTime(on&&s.braking&&v>.3?.012*r.brake*Math.min(1,v/3):0,t,.04)
   ratchet.frequency.setTargetAtTime(Math.max(6,v*11),t,.03)
   click.gain.setTargetAtTime(on&&v>.6&&!r.pedalling?.028:0,t,.03)
   if(on&&hits!==null&&r.hits>hits&&t-last>.045){thud(r.hit,t);last=t}
   hits=r.hits
 }
}
