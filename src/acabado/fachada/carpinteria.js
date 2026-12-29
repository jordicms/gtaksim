import {mezcla,entre,multiplica,pano,LAMAS,LIBRETE,PLIEGUES} from './piezas.js'
export const MADERA='madera',PIEDRA='piedra',REVOCO='revoco',LADRILLO='ladrillo',VARIO='vario',VIDRIO='vidrio',MATE='mate',HIERRO='hierro'
const forja='#26282b'

// Lo que decía cada lámina pintada: color del marco, cuánto baja la persiana,
// su color y cuántas hojas. `madera` cambia también el material.
export const tipos={
 vidrio:{marco:'#efebe0',baja:.12,lama:'#efe8d8'},media:{marco:'#e6e2d8',baja:.56,lama:'#efe8d8'},
 carbon:{marco:'#34373b',baja:.22,lama:'#efe8d8'},cerrada:{marco:'#4a4643',baja:1,lama:'#ece5d5'},
 galeria:{marco:'#e6e1d5',baja:.7,lama:'#efe8d8',hojas:4},nogal:{marco:'#6f4a34',baja:.28,lama:'#d08a5e',madera:true},
 lacado:{marco:'#4a3a31',baja:.8,lama:'#a06a48'},sol:{marco:'#5e554a',baja:.97,lama:'#d7c5aa'},
 acristalada:{marco:'#e6e6e0',baja:0,hojas:4,lisa:true,vidrio:MATE},
 oscura:{marco:'#4a4038',baja:0},luna:{marco:'#6d7070',baja:0,lisa:true},mate:{marco:'#8f918d',baja:0,lisa:true,vidrio:MATE},mallorquin:{marco:'#80593f',baja:0,madera:true,estera:true},vitrinas:{marco:'#3b403f',baja:0,lama:'#efe8d8',lisa:true}
}
// Ventana o balconera en un plano: marco, hojas, cristal, visillo y persiana.
export function ventana(k,{x,w,b,h,v,name,paint,puerta,r,encendida,cortina=r()<.62}){
 const e=tipos[name]??tipos.vidrio,t=b+h,m=e.madera?MADERA:VARIO,o={c:e.marco,de:'lacado'},vert={...o,veta:'y'}
 const g=e.madera?.06:.045,hojas=e.hojas??Math.max(w<.95?1:2,Math.round(w/1.05)),tapa=e.baja>=.99
 // La medida de la foto manda; solo se desiguala un poco entre plantas.
 const baja=tapa?1:Math.max(0,Math.min(.97,e.baja+(e.baja>.15?(r()-.5)*.1:0)))
 const lama=paint&&paint!=='#ffffff'&&!e.madera?multiplica(e.lama??'#ffffff',paint):e.lama
 const ancho=(w-2*g)/hojas,l=e.madera?.07:.05,panel=puerta&&!e.lisa?(e.madera?.42:.1):0,fin=t-(h-.02)*baja
 const lado=r()<.5?1.02:.3+r()*.3
 if(!k.fino){
   // De lejos bastan el marco en un plano, un cristal por hoja y la persiana.
   k.cara(m,[[x-w/2,b,v-.02],[x+w/2,b,v-.02],[x+w/2,t,v-.02],[x-w/2,t,v-.02]],o)
   // Lo que se ve por el cristal: a medias la cortina y el cuarto, según lo echada que esté.
   // En el móvil no hay versión de cerca: el cristal tira a azul, como en la fachada sencilla.
   const cuarto=encendida?'#8a7a66':'#3f3d3a',dentro=cortina?entre(cuarto,encendida?'#b09a78':'#8f897d',Math.min(1,lado)):cuarto
   const visto=k.funde?entre(dentro,encendida?'#5f7b84':'#4a7488',.6):dentro
   if(!tapa)for(let j=0;j<hojas;j++){
     const u0=x-w/2+g+ancho*j+l,u1=u0+ancho-2*l,y0=b+g+l+panel,y1=Math.min(t-g-l,fin+.05)
     if(u1-u0<.05||y1-y0<.05)continue
     const q=z=>[[u0,y0,z],[u1,y0,z],[u1,y1,z],[u0,y1,z]]
     // De día la encendida no se nota: solo se le quita luz ambiente, y de noche alumbra igual.
     k.cara(VARIO,q(v-.012),{c:visto,de:encendida?'encendido':'yeso',a:encendida?.12:.45})
     k.cara(e.vidrio??VIDRIO,q(v),{a:1,...e.vidrio&&{c:'#a9c0ba'}})
   }
   if(baja>.02)enrollable(k,x,w-.03,t-.01,v+.03,(h-.02)*baja,lama,r)
   return
 }
 for(const s of [-1,1])k.caja(m,{u:x+s*(w/2-g/2),y:b,w:g,h,v0:v-.05,v1:v+.03,o:vert,sin:s<0?'ati':'atd'})
 for(const y of [b,t-g])k.caja(m,{u:x,y,w:w-2*g,h:g,v0:v-.05,v1:v+.03,o,sin:y===b?'aid':'tid'})
 // Unas cortinas echadas del todo y otras recogidas hacia los lados.
 if(!tapa)for(let j=0;j<hojas;j++){
   const c=x-w/2+g+ancho*(j+.5),z=v+(j%2&&!e.madera?-.012:.008),y0=b+g+l+panel,y1=t-g-l
   for(const s of [-1,1])k.caja(m,{u:c+s*(ancho-l)/2,y:b+g,w:l,h:h-2*g,v0:z-.035,v1:z,o:vert,sin:s<0&&!j?'ati':s>0&&j===hojas-1?'atd':'at'})
   if(fin>y1)k.caja(m,{u:c,y:t-g-l,w:ancho-2*l,h:l,v0:z-.035,v1:z,o,sin:'tid'})
   k.caja(m,{u:c,y:b+g,w:ancho-2*l,h:l+panel,v0:z-.035,v1:z-(panel>.2?.012:0),b:panel>.2?.026:0,o,sin:'aid'})
   const u0=c-ancho/2+l,u1=c+ancho/2-l
   if(u1-u0>.05&&y1-y0>.05){
     k.cara(e.vidrio??VIDRIO,[[u0,y0,z-.018],[u1,y0,z-.018],[u1,y1,z-.018],[u0,y1,z-.018]],{a:1,...e.vidrio&&{c:'#a9c0ba'}})
     if(cortina)visillo(k,...j%2?[u1-(u1-u0)*lado,u1+.02]:[u0-.02,u0+(u1-u0)*lado],y0-.03,y1,z-.1,r,encendida)
   }
 }
 if(puerta&&!e.lisa)k.tubo(VARIO,[[x+.05,b+1.02,v+.01],[x+.05,b+1.02,v+.05],[x+.12,b+1.01,v+.05]],.008,{c:'#b9b4a8',de:'zinc',lados:4})
 if(baja>.02)enrollable(k,x,w-.03,t-.01,v+.055,(h-.02)*baja,lama,r)
}
function visillo(k,l,r,b,t,v,rnd,encendida){
 const fase=rnd()*6,f=u=>fase+(u-l)*46
 k.cara(VARIO,[[l,b,v],[r,b,v],[r,t,v],[l,t,v]],{c:'#e9e1d2',de:encendida?'encendido':'tela',a:.6,uv:[[PLIEGUES,f(l)],[PLIEGUES,f(r)],[PLIEGUES,f(r)],[PLIEGUES,f(l)]]})
}
// Persiana enrollable de lamas, bajada lo que diga `baja` en metros. El
// relieve de cada lama lo pone el sombreador: un plano y su remate.
export function enrollable(k,x,w,t,v,baja,color,r,m=VARIO,paso=.047){
 const l=x-w/2,d=x+w/2,de='plastico',n=Math.max(1,Math.round(baja/paso)),id=LAMAS+Math.floor(r()*90)
 k.cara(VARIO,[[l,t-n*paso,v],[d,t-n*paso,v],[d,t,v],[l,t,v]],{c:color,de,uv:[[id,0],[id,0],[id,n],[id,n]]})
 k.caja(VARIO,{u:x,y:t-n*paso-.03,w,h:.034,v0:v-.02,v1:v+.007,o:{c:mezcla(color,.8),de},sin:'tid'})
}
// Postigos de lamas fijas, cerrados sobre el hueco.
export function mallorquina(k,{x,w,b,h,v,paint,tono=1,blanca,fondo}){
 const c=paint&&paint!=='#ffffff'?mezcla(paint,tono):blanca?'#dedbd2':'#6b4a38',m=MADERA,n=2,a=w/n,l=.07
 // Lo oscuro que asoma por las juntas; sin él se ve el muro claro de detrás.
 // Con fondo, las lamas son mates: lacadas devolvían el sol y salían blancas.
 if(fondo)k.cara(VARIO,[[x-w/2,b,v-.045],[x+w/2,b,v-.045],[x+w/2,b+h,v-.045],[x-w/2,b+h,v-.045]],{c:mezcla(c,.4),de:'yeso'})
 for(let j=0;j<n;j++){
   const u=x+(j-.5)*a,o={c,veta:'y'}
   for(const s of [-1,1])k.caja(m,{u:u+s*(a-l)/2,y:b,w:l-.006,h,v0:v-.04,v1:v,o,sin:'at'})
   for(const y of [b,b+h*.46,b+h-l])k.caja(m,{u,y,w:a-2*l,h:l,v0:v-.04,v1:v,o:{c},sin:'id'})
   for(const [y0,y1] of [[b+l,b+h*.46],[b+h*.46+l,b+h-l]]){
     const q=Math.max(1,Math.round((y1-y0)/.052))
     k.cara(VARIO,[[u-a/2+l,y0,v-.018],[u+a/2-l,y0,v-.018],[u+a/2-l,y1,v-.018],[u-a/2+l,y1,v-.018]],{c,de:fondo||k.funde?'goma':'lacado',uv:[[LIBRETE,0],[LIBRETE,0],[LIBRETE,q],[LIBRETE,q]]})
   }
 }
}
// Persiana alicantina de cadenilla. Con balcón, la de la planta principal cae
// por fuera de la barandilla; las demás quedan a medias, con el rollo atado.
export function alicantina(k,h,balcon,r){
 const w=h.w+.06,x=h.x,paso=k.fino?.12:.4,fuera=h.n===1&&balcon,camino=[],recto=fuera?1.18:1.28,v0=.048
 for(let s=0;s<recto;s+=paso)camino.push([h.t+.03-s,v0+.012*Math.sin(s*2.2)])
 if(fuera){
   const [y0,z0]=camino.at(-1),y1=balcon.y+1.045,z1=balcon.d+.03,n=Math.ceil(Math.hypot(y0-y1,z1-z0)/paso)
   for(let j=1;j<=n;j++){const f=j/n;camino.push([y0+(y1-y0)*f-.035*Math.sin(f*Math.PI),z0+(z1-z0)*f])}
   for(let s=paso;s<.46;s+=paso)camino.push([y1-s,z1+.022+.01*Math.sin(s*9)])
 }
 for(let j=1;j<camino.length;j++){
   const [y,z]=camino[j-1],[q,u]=camino[j],n=Math.max(1,Math.round(Math.hypot(q-y,u-z)/.036))
   const p=(f,s)=>[x+s*w/2,y+(q-y)*f,z+(u-z)*f]
   k.cara(VARIO,[p(1,-1),p(1,1),p(0,1),p(0,-1)],{c:'#b98b5c',de:'tela',uv:[[LAMAS+7,0],[LAMAS+7,0],[LAMAS+7,n],[LAMAS+7,n]]})
 }
 if(k.fino)for(const s of [-.36,-.12,.12,.36])k.tubo(VARIO,camino.map(([y,z])=>[x+s*w,y,z+.012]),.0045,{lados:4,c:'#5d4630',de:'tela'})
 if(!fuera){
   const [y,z]=camino.at(-1)
   k.tubo(MADERA,[[x-w/2,y-.07,z+.02],[x+w/2,y-.07,z+.02]],.078,{lados:8,c:'#a97c50',de:'tela'})
   for(const s of [-.27,.27])k.tubo(VARIO,[[x+s*w,h.t+.02,.08],[x+s*w,y,z+.1],[x+s*w,y-.09,z+.1],[x+s*w,y-.15,z+.02]],.005,{lados:4,c:'#e5dcc4',de:'tela'})
 }
 k.caja(MADERA,{u:x,y:h.t+.015,w:w+.04,h:.055,v0:.02,v1:.075,b:.006,o:{c:'#8f6842'}})
}
// La puerta lleva el color apuntado. Los claros son los de la lámina sin teñir, que
// era de madera: la oscurecen, igual que en la fachada sencilla.
export function tonoDePuerta(paint,madera='#80563d'){
 if(!paint||paint==='#ffffff')return madera
 const n=parseInt(paint.slice(1),16),luz=((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255
 return luz>.5?multiplica(madera,paint):paint
}
// Puerta de casa de dos hojas: cuarterones abajo y cristal con reja arriba.
export function portal(k,{x,w,b,h,v,paint},c=tonoDePuerta(paint)){
 // En el móvil, algo más oscura: así no salta tanto desde la sencilla, casi negra.
 if(k.funde)c=mezcla(c,.72)
 // De lejos no hay cuarto detrás: un paño oscuro en vez de un cristal que deja ver el muro.
 const luna=(ps)=>k.fino?k.cara(VIDRIO,ps,{a:1}):k.cara(VARIO,ps,{c:'#36474f',de:'lacado',a:.6})
 const n=w<1.15?1:2,t=b+h,alto=Math.min(h,2.25),g=.07
 for(const s of [-1,1])k.caja(MADERA,{u:x+s*(w/2-g/2),y:b,w:g,h,v0:v-.05,v1:v+.03,b:.006,o:{c,veta:'y'}})
 k.caja(MADERA,{u:x,y:t-g,w:w-2*g,h:g,v0:v-.05,v1:v+.03,b:.006,o:{c}})
 if(h-alto>.2){
   k.caja(MADERA,{u:x,y:b+alto-g,w:w-2*g,h:g,v0:v-.05,v1:v+.02,b:.006,o:{c}})
   luna([[x-w/2+g,b+alto,v-.02],[x+w/2-g,b+alto,v-.02],[x+w/2-g,t-g,v-.02],[x-w/2+g,t-g,v-.02]])
 }
 const top=b+alto-g,a=(w-2*g)/n,l=.1
 for(let j=0;j<n;j++){
   const u=x-w/2+g+a*(j+.5),z=v+.01
   for(const s of [-1,1])k.caja(MADERA,{u:u+s*(a-l)/2,y:b+.01,w:l-.004,h:top-b-.014,v0:z-.045,v1:z,b:.007,o:{c,veta:'y'}})
   for(const [y,q] of [[b+.01,.17],[b+.88,.12],[top-l,l-.004]])k.caja(MADERA,{u,y,w:a-2*l,h:q,v0:z-.045,v1:z,b:.007,o:{c}})
   k.caja(MADERA,{u,y:b+.18,w:a-2*l,h:.7,v0:z-.045,v1:z-.01,b:.035,o:{c:mezcla(c,.93),veta:'y'}})
   const u0=u-a/2+l,u1=u+a/2-l,y0=b+1,y1=top-l
   luna([[u0,y0,z-.03],[u1,y0,z-.03],[u1,y1,z-.03],[u0,y1,z-.03]])
   pano(k,[u0,y0,z-.012],[u1,y0,z-.012],y1-y0,'barras',forja)
 }
 k.tubo(VARIO,[[x+(n>1?.06:w*.3),b+.95,v+.045],[x+(n>1?.06:w*.3),b+1.3,v+.045]],.013,{c:'#c9a35c',de:'laton'})
}
// Cancela de hierro delante de una puerta acristalada.
export function cancela(k,h,v,r){
 const {x,w,b,t}=h,z=v+.05,o={c:forja,de:'hierro'},barra=(u,y,a,e,g=.016)=>k.caja(VARIO,{u,y,w:a,h:e,v0:z-g,v1:z+g,b:.003,o})
 for(const s of [-1,1])barra(x+s*(w/2-.025),b,.05,t-b,.022)
 for(const y of [b,b+.62,Math.min(b+2.02,t-.3),t-.05])barra(x,y,w-.08,.045,.02)
 k.caja(VARIO,{u:x,y:b+.05,w:w-.1,h:.57,v0:z-.012,v1:z,b:.02,o:{c:'#1d2023',de:'hierro'}})
 pano(k,[h.l+.05,b+.66,z],[h.r-.05,b+.66,z],t-b-.72,'cancela',forja)
 k.cara(VIDRIO,[[h.l,b+.6,v-.04],[h.r,b+.6,v-.04],[h.r,t,v-.04],[h.l,t,v-.04]],{a:1})
 k.caja(VARIO,{u:x+w/2-.1,y:b+1.0,w:.05,h:.17,v0:z,v1:z+.028,b:.004,o:{c:'#8f8a7e',de:'zinc'}})
 k.tubo(VARIO,[[x+w/2-.1,b+1.1,z+.025],[x+w/2-.1,b+1.1,z+.06],[x+w/2-.2,b+1.1,z+.06]],.009,{c:'#c0a05c',de:'laton'})
}
// Reja fija delante de una ventana de la planta baja.
// `suelta`: de lejos basta el paño, sin las tres pletinas.
export function reja(k,h,c=forja,kind='reja',pared=0,suelta){
 const {x,w,b,t}=h,z=pared+.045,o={c,de:'hierro'}
 if(k.fino||!suelta)for(const y of [b+.04,(b+t)/2,t-.06])k.caja(VARIO,{u:x,y,w:w+.08,h:.03,v0:z-.006,v1:z+.006,o})
 pano(k,[x-w/2,b+.01,z],[x+w/2,b+.01,z],t-b-.02,kind,c)
 if(k.fino)for(const s of [-1,1])for(const y of [b+.055,t-.045])k.caja(VARIO,{u:x+s*(w/2+.03),y:y-.012,w:.024,h:.024,v0:pared,v1:z,o})
}
// Puerta de garaje de paños horizontales y puertas de tabla vertical.
export function hojaLisa(k,{x,w,b,h,v,name,paint}){
 const c=paint&&paint!=='#ffffff'?paint:name==='liston'?'#8a5a3a':'#d6d2c8',z=v+.05
 if(name==='seccional'){
   k.cara(VARIO,[[x-w/2,b,z],[x+w/2,b,z],[x+w/2,b+h,z],[x-w/2,b+h,z]],{c,de:'lacado',uv:[[LAMAS,0],[LAMAS,0],[LAMAS,5],[LAMAS,5]]})
   return k.caja(VARIO,{u:x,y:b+h*.42,w:.16,h:.035,v0:z,v1:z+.04,o:{c:'#5d5b56',de:'zinc'}})
 }
 const n=Math.max(3,Math.round(w/.14))
 for(let j=0;j<(k.fino?n:1);j++){
   const a=k.fino?w/n:w
   k.caja(MADERA,{u:x-w/2+a*(j+.5),y:b,w:a-.008,h,v0:v,v1:z,o:{c:mezcla(c,.94+.1*((j*37)%5)/4),veta:'y'},sin:'at'})
 }
 k.caja(VARIO,{u:x+w*.36,y:b+1,w:.05,h:.17,v0:z,v1:z+.03,o:{c:'#8f8a7e',de:'zinc'}})
}
