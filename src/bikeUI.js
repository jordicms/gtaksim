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
// Rueda libre, roce del neumático y aire. Un bucle de ruido de un segundo.
export function bikeSound(ctx){
 const noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),data=noise.getChannelData(0)
 for(let i=0,seed=7;i<data.length;i++){seed=seed*16807%2147483647;data[i]=seed/1073741823.5-1}
 const source=ctx.createBufferSource(),air=ctx.createBiquadFilter(),wind=ctx.createGain()
 source.buffer=noise;source.loop=true;air.type='bandpass';air.Q.value=.6
 wind.gain.value=0;source.connect(air).connect(wind).connect(ctx.destination);source.start()
 const ratchet=ctx.createOscillator(),clip=ctx.createBiquadFilter(),click=ctx.createGain()
 ratchet.type='sawtooth';clip.type='highpass';clip.frequency.value=2100;click.gain.value=0
 ratchet.connect(clip).connect(click).connect(ctx.destination);ratchet.start()
 return s=>{
   const t=ctx.currentTime,on=s.riding()&&!s.foot&&!s.flight,v=on?Math.abs(s.speed):0
   const skid=on?s.ride.drift*Math.min(1,v/4):0
   air.frequency.setTargetAtTime(skid>.2?1500:260+v*52,t,.05)
   wind.gain.setTargetAtTime(v<.2?0:.004+.0011*v+skid*.05,t,.07)
   ratchet.frequency.setTargetAtTime(Math.max(6,v*11),t,.03)
   click.gain.setTargetAtTime(on&&v>.6&&!s.ride.pedalling?.028:0,t,.03)
 }
}
