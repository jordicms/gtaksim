import {random,dist} from './geo.js'


// These extras have stable positions and share the same dialogue and rendering data.
export function neighbours(s,move,sites=[]){
 const rng=random(847),extras=Array.from({length:96},()=>[rng(),rng(),rng()])
 const conversations={
  school:['Solo son dos minutos, que hoy dejan la mochila en clase.','¡Y el disfraz era para hoy! ¿Alguien lleva cartulina?','Quien haya aparcado en tercera fila, que levante la mano.'],
  party:['Me han dicho que en la otra calle se oye mejor al DJ.','Una y a casa. Eso lo he dicho ya en tres terrazas.','Demà, esmorzar al poble. Si nos levantamos.'],
  beach:['Excuse me… Is this the bus to the festival?','¡Esa sombrilla estaba aquí cuando he llegado a las siete!','¿A que no adivinas dónde hemos enterrado las llaves?'],
  local:['Bon dia! La ruta de les Vil·les empieza junto al mar.','Al amanecer, el Voramar tiene otra luz.','El viernes por la noche, pásate por Els Dolors.']
 }
 const seen=new Set()
 s.extras=[]
 s.discovered=()=>seen.size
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
    if(dist(p,[x,z])<160)list.push({p:[x,z],a:seed*6,v:0,seed,type:'beach'})
   }
  }
  for(const i of rh.school?[4,5,8]:rh.party?[3,12]:[]){
   const stop=s.stops[i]
   if(dist(p,stop.p)>180)continue
   for(let j=0;j<25;j++){
     const [u,v,seed]=extras[j+25]
     const q=move(stop.p,stop.yaw,(u-.5)*25,stop.e.r.w*.5+.65+v*2.35)
     if(!s.blocked(...q,.23))list.push({p:q,a:seed*6,seed,v:rh.party?.68:0,type:rh.party?'party':'school'})
   }
  }
  for(const w of s.crossers||[])if(dist(p,w.p)<145)list.push(w)
  const previous=new Map(s.extras.filter(w=>w.home).map(w=>[w.home,w]))
  s.extras=list.map(w=>{
    if(w.mark)return w
    w.home=w.type+':'+w.p.join(',')
    return previous.get(w.home)||w
  })
  s.speaker=null
  if(s.foot){
   let gap=5
   for(const v of [...s.extras,...s.people]){
     const d=dist(p,v.p)
     if(d<gap){gap=d;s.speaker=v}
   }
  }
 }
 s.talk=()=>{
   if(!s.speaker)return 'Acércate a alguien a pie'
   const {type='local',seed}=s.speaker
   const first=!seen.has(type)&&type!=='local'
   if(first)seen.add(type)
   const lines=conversations[type]
   return '«'+lines[Math.floor(seed*lines.length)]+'»'+(first?(seen.size===3?'  ★ Cronista de Benicàssim':'  ·  Historias '+seen.size+'/3'):'')
 }
}
