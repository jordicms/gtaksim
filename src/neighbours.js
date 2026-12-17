import {random,dist} from './geo.js'
import {seatedAt} from './evening.js'


// These extras have stable positions and share the same dialogue and rendering data.
export function neighbours(s,move,sites=[]){
 const rng=random(847),extras=Array.from({length:96},()=>[rng(),rng(),rng()])
 const conversations={
  aquarama:['Nos vemos al salir, debajo del sol de la entrada.','¿Has visto la torre desde la piscina de olas?','Me quedo en Los Lagos. Ya me contarás qué tal el rojo.','¿Otra carrera en las pistas azules? Esta vez elijo yo el carril.','Hemos dejado las toallas bajo la tercera sombrilla de paja.'],
  school:['Solo son dos minutos, que hoy dejan la mochila en clase.','¡Y el disfraz era para hoy! ¿Alguien lleva cartulina?','Quien haya aparcado en tercera fila, que levante la mano.'],
  party:['Me han dicho que en la otra calle se oye mejor al DJ.','Una y a casa. Eso lo he dicho ya en tres terrazas.','Demà, esmorzar al poble. Si nos levantamos.'],
  sala:['¿Has visto la pista desde arriba? La escalera roja está al lado de la cabina.','¡Esa es la que pusieron ayer en la plaza!','Habíamos quedado junto a la palmera. Tendríamos que haber dicho cuál.','De camino he oído los karts desde la carretera.'],
  beach:['Excuse me… Is this the bus to the festival?','¡Esa sombrilla estaba aquí cuando he llegado a las siete!','¿A que no adivinas dónde hemos enterrado las llaves?'],
  local:['Bon dia! La ruta de les Vil·les empieza junto al mar.','Al amanecer, el Voramar tiene otra luz.','El viernes por la noche, pásate por Els Dolors.']
 }
 const seen=new Set()
 s.extras=[]
 s.discovered=()=>seen.size
 s.canHear=w=>!s.bridge?.different(s.foot,w)&&
   (w.venue!=='buddha-benicassim'||s.sala.pavement(...s.foot)<1.36)
 s.neighbours=()=>{
  const p=s.player(),rh=s.rhythm,list=[]
  if(rh.h>=8&&rh.h<23)for(const {pos,a,side,style} of sites){
   if(dist(p,pos(0,side*7))>116)continue
   for(const k of [-1,1]){
    const q=pos((style===1?2:-2)+k*.65,side*6.59)
    list.push({p:q,a:a+(k>0?Math.PI+side*.36:-side*.36),
      seed:(k<0?.21:.73)+style*.062,v:0,type:'local'})
   }
  }
  if(rh.beach){
   const sector=Math.floor(p[1]/100)
   for(let j=0;j<extras.length;j++){
    const [u,v,seed]=extras[j],z=(sector-1+j%3)*100+100*v,x=s.edge(z)-3-u*15
    if(dist(p,[x,z])>=160||s.blocked(x,z,.35))continue
    // Keep swimmers on the sand and off the narrow fingers of breakwaters.
    if(Math.abs(s.edge(z-4)-s.edge(z+4))>15||[z-1,z+1].some(v=>x>s.edge(v)-2.4))continue
    if(Math.min(s.edge(z-8),s.edge(z+8))<x-4)continue
    list.push({p:[x,z],a:seed*6,v:0,seed,type:'beach'})
   }
  }
  for(const i of rh.school?[4,5,8]:rh.party?[3,12]:[]){
   const stop=s.stops[i]
   if(dist(p,stop.p)>180)continue
   const comba=stop.e.r.id===23970425
   for(let j=0;j<25;j++){
     const [u,v,seed]=extras[j+25]
     // Leave the through footpath open. The gate is 15 m along the block.
     const along=comba?7+(u-.5)*31:(u-.5)*25
     const offset=stop.e.r.w*.5+(comba?1.91+v*1.41:.65+v*2.35)
     const q=move(stop.p,stop.yaw,along,offset)
     if(s.blocked(...q,.32)||list.some(w=>dist(q,w.p)<.84))continue
     list.push({p:q,a:seed*6,seed,v:rh.party?.68:0,type:rh.party?'party':'school'})
   }
  }
  if(s.parque&&p[0]>-1180&&p[0]<-760&&p[1]>950&&p[1]<1340){
   for(const w of s.parque.visitors)if(dist(p,w.p)<90&&seatedAt(w,rh.h))list.push({...w})
  }
  // Put the dancers in the same list as the other people who can
  // be spoken to. The plan stays immutable across independent games.
  if(s.sala&&dist(p,s.sala.lamps[0])<93){
   for(const w of s.sala.dancers)if(seatedAt(w,rh.h))list.push({...w})
  }
  for(const w of s.crossers||[])if(dist(p,w.p)<145)list.push(w)
  const previous=new Map(s.extras.filter(w=>w.home).map(w=>[w.home,w]))
  s.extras=list.map(w=>{
    if(w.mark)return w
    w.home=w.type+':'+w.p.join(',')
    return previous.get(w.home)||w
  })
  s.speaker=null
  if(s.foot&&!s.underpass){
   let gap=5
   for(const v of [...s.extras,...s.people]){
     const d=dist(p,v.p)
     if(d<gap&&s.canHear(v)){gap=d;s.speaker=v}
   }
  }
 }
 s.talk=()=>{
   if(!s.speaker)return 'Acércate a alguien a pie'
   const {type='local',seed}=s.speaker
   const first=!seen.has(type)&&type!=='local'
   if(first)seen.add(type)
   const lines=conversations[s.speaker.venue==='buddha-benicassim'?'sala':s.speaker.venue==='aquarama'?'aquarama':type]
   return '«'+lines[Math.floor(seed*lines.length)]+'»'+(first?(seen.size===3?'  ★ Cronista de Benicàssim':'  ·  Historias '+seen.size+'/3'):'')
 }
}
