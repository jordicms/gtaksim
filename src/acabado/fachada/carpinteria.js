import {mezcla,multiplica,aro} from './piezas.js'
export const MADERA='madera',PIEDRA='piedra',REVOCO='revoco',LADRILLO='ladrillo',VARIO='vario',VIDRIO='vidrio',MATE='mate'
const forja='#26282b'

// Lo que decía cada lámina pintada: color del marco, cuánto baja la persiana,
// su color y cuántas hojas. `madera` cambia también el material.
export const tipos={
 vidrio:{marco:'#efebe0',baja:.12,lama:'#efe8d8'},media:{marco:'#e6e2d8',baja:.56,lama:'#efe8d8'},
 carbon:{marco:'#34373b',baja:.22,lama:'#efe8d8'},cerrada:{marco:'#4a4643',baja:1,lama:'#ece5d5'},
 galeria:{marco:'#e6e1d5',baja:.7,lama:'#efe8d8',hojas:4},nogal:{marco:'#6f4a34',baja:.28,lama:'#d08a5e',madera:true},
 lacado:{marco:'#4a3a31',baja:.8,lama:'#a06a48'},sol:{marco:'#5e554a',baja:.97,lama:'#d7c5aa'},
 mallorquin:{marco:'#80593f',baja:0,madera:true,estera:true}
}
// Ventana o balconera en un plano: marco, hojas, cristal, visillo y persiana.
export function ventana(k,{x,w,b,h,v,name,paint,puerta,r,encendida,cortina=r()<.62}){
 const e=tipos[name]??tipos.vidrio,t=b+h,m=e.madera?MADERA:VARIO,o={c:e.marco,de:'lacado'},vert={...o,veta:'y'}
 const g=e.madera?.06:.045,hojas=e.hojas??Math.max(w<.95?1:2,Math.round(w/1.05)),tapa=e.baja>=.99
 for(const s of [-1,1])k.caja(m,{u:x+s*(w/2-g/2),y:b,w:g,h,v0:v-.05,v1:v+.03,b:.005,o:vert})
 for(const y of [b,t-g])k.caja(m,{u:x,y,w:w-2*g,h:g,v0:v-.05,v1:v+.03,b:.005,o})
 const ancho=(w-2*g)/hojas,l=e.madera?.07:.05,panel=puerta?(e.madera?.42:.1):0
 // Unas echadas del todo y otras recogidas hacia los lados.
 const lado=r()<.5?1.02:.3+r()*.3
 if(!tapa){
   for(let j=0;j<hojas;j++){
     const c=x-w/2+g+ancho*(j+.5),z=v+(j%2&&!e.madera?-.012:.008),y0=b+g+l+panel,y1=t-g-l
     for(const s of [-1,1])k.caja(m,{u:c+s*(ancho-l)/2,y:b+g,w:l,h:h-2*g,v0:z-.035,v1:z,b:.005,o:vert})
     k.caja(m,{u:c,y:t-g-l,w:ancho-2*l,h:l,v0:z-.035,v1:z,b:.005,o})
     k.caja(m,{u:c,y:b+g,w:ancho-2*l,h:l+panel,v0:z-.035,v1:z-(panel>.2?.012:0),b:panel>.2?.026:.005,o})
     const u0=c-ancho/2+l,u1=c+ancho/2-l
     if(u1-u0>.05&&y1-y0>.05){
       k.cara(VIDRIO,[[u0,y0,z-.018],[u1,y0,z-.018],[u1,y1,z-.018],[u0,y1,z-.018]],{a:1})
       if(cortina)visillo(k,...j%2?[u1-(u1-u0)*lado,u1+.02]:[u0-.02,u0+(u1-u0)*lado],y0-.03,y1,z-.1,r,encendida)
     }
   }
   if(puerta&&k.fino)k.tubo(VARIO,[[x+.05,b+1.02,v+.01],[x+.05,b+1.02,v+.05],[x+.12,b+1.01,v+.05]],.008,{c:'#b9b4a8',de:'zinc'})
 }
 // La medida de la foto manda; solo se desiguala un poco entre plantas.
 const baja=tapa?1:Math.max(0,Math.min(.97,e.baja+(e.baja>.15?(r()-.5)*.1:0)))
 const lama=paint&&paint!=='#ffffff'&&!e.madera?multiplica(e.lama??'#ffffff',paint):e.lama
 if(baja>.02)enrollable(k,x,w-.03,t-.01,v+.055,(h-.02)*baja,lama,r,e.madera?MADERA:VARIO)
}
function visillo(k,l,r,b,t,v,rnd,encendida){
 const n=k.fino?Math.max(4,Math.round((r-l)/.055)):1,fase=rnd()*6,de=encendida?'encendido':'tela'
 const p=(j,y)=>{const f=j/n;return [l+(r-l)*f,y,v+.018*Math.sin(f*n*1.45+fase)*(y===b?1.5:.7)]}
 for(let j=0;j<n;j++)k.cara(VARIO,[p(j,b),p(j+1,b),p(j+1,t),p(j,t)],{c:j%2?'#efe8da':'#ddd4c2',de,a:.6})
}
// Persiana enrollable de lamas, bajada lo que diga `baja` en metros.
export function enrollable(k,x,w,t,v,baja,color,r,m=VARIO,paso=.047){
 const l=x-w/2,d=x+w/2,de='plastico'
 if(!k.fino)return k.cara(m,[[l,t-baja,v],[d,t-baja,v],[d,t,v],[l,t,v]],{c:mezcla(color,.93),de})
 const n=Math.max(1,Math.round(baja/paso))
 for(let j=0;j<n;j++){
   const y=t-(j+1)*paso,c=mezcla(color,.95+r()*.08)
   k.cara(m,[[l,y+.004,v-.008],[d,y+.004,v-.008],[d,y+.026,v+.003],[l,y+.026,v+.003]],{c,de})
   k.cara(m,[[l,y+.026,v+.003],[d,y+.026,v+.003],[d,y+paso+.002,v-.007],[l,y+paso+.002,v-.007]],{c,de})
 }
 k.caja(m,{u:x,y:t-n*paso-.03,w,h:.034,v0:v-.02,v1:v+.007,b:.005,o:{c:mezcla(color,.8),de}})
}
// Postigos de lamas fijas, cerrados sobre el hueco.
export function mallorquina(k,{x,w,b,h,v,paint}){
 const c=paint&&paint!=='#ffffff'?mezcla(paint,1.25):'#6b4a38',m=MADERA,n=2,a=w/n,l=.07
 for(let j=0;j<n;j++){
   const u=x+(j-.5)*a
   for(const s of [-1,1])k.caja(m,{u:u+s*(a-l)/2,y:b,w:l-.006,h,v0:v-.04,v1:v,b:.006,o:{c,veta:'y'}})
   for(const y of [b,b+h*.46,b+h-l])k.caja(m,{u,y,w:a-2*l,h:l,v0:v-.04,v1:v,b:.006,o:{c}})
   for(const [y0,y1] of [[b+l,b+h*.46],[b+h*.46+l,b+h-l]]){
     if(!k.fino){k.cara(m,[[u-a/2+l,y0,v-.02],[u+a/2-l,y0,v-.02],[u+a/2-l,y1,v-.02],[u-a/2+l,y1,v-.02]],{c:mezcla(c,.8)});continue}
     k.cara(m,[[u-a/2+l,y0,v-.036],[u+a/2-l,y0,v-.036],[u+a/2-l,y1,v-.036],[u-a/2+l,y1,v-.036]],{c:'#2a201b',a:.3})
     for(let y=y0;y<y1-.03;y+=.052)k.cara(m,[[u-a/2+l,y,v-.004],[u+a/2-l,y,v-.004],[u+a/2-l,y+.046,v-.034],[u-a/2+l,y+.046,v-.034]],{c})
   }
 }
}
// Persiana alicantina de cadenilla. Con balcón, la de la planta principal cae
// por fuera de la barandilla; las demás quedan a medias, con el rollo atado.
export function alicantina(k,h,balcon,r){
 const w=h.w+.06,x=h.x,paso=k.fino?.036:.3,fuera=h.n===1&&balcon,camino=[],recto=fuera?1.18:1.28,v0=.048
 for(let s=0;s<recto;s+=paso)camino.push([h.t+.03-s,v0+.012*Math.sin(s*2.2)])
 if(fuera){
   const [y0,z0]=camino.at(-1),y1=balcon.y+1.045,z1=balcon.d+.03,n=Math.ceil(Math.hypot(y0-y1,z1-z0)/paso)
   for(let j=1;j<=n;j++){const f=j/n;camino.push([y0+(y1-y0)*f-.035*Math.sin(f*Math.PI),z0+(z1-z0)*f])}
   for(let s=paso;s<.46;s+=paso)camino.push([y1-s,z1+.022+.01*Math.sin(s*9)])
 }
 for(let j=1;j<camino.length;j++){
   const [y,z]=camino[j-1],[q,u]=camino[j],e=Math.hypot(q-y,u-z)||1,ny=(u-z)/e,nz=(y-q)/e,c=mezcla('#b98b5c',.84+r()*.26)
   const p=(f,g,s)=>[x+s*w/2,y+(q-y)*f+ny*g,z+(u-z)*f+nz*g]
   if(!k.fino){k.cara(MADERA,[p(1,0,-1),p(1,0,1),p(0,0,1),p(0,0,-1)],{c:'#b08558'});continue}
   k.cara(MADERA,[p(.94,.001,-1),p(.94,.001,1),p(.5,.009,1),p(.5,.009,-1)],{c})
   k.cara(MADERA,[p(.5,.009,-1),p(.5,.009,1),p(.06,.001,1),p(.06,.001,-1)],{c})
 }
 if(k.fino)for(const s of [-.36,-.12,.12,.36])k.tubo(VARIO,camino.filter((_,j)=>j%4===0).map(([y,z])=>[x+s*w,y,z+.012]),.0045,{lados:4,c:'#5d4630',de:'tela'})
 if(!fuera){
   const [y,z]=camino.at(-1)
   k.tubo(MADERA,[[x-w/2,y-.07,z+.02],[x+w/2,y-.07,z+.02]],.078,{lados:10,c:'#a97c50',de:'tela'})
   for(const s of [-.27,.27])k.tubo(VARIO,[[x+s*w,h.t+.02,.08],[x+s*w,y,z+.1],[x+s*w,y-.09,z+.1],[x+s*w,y-.15,z+.02]],.005,{lados:4,c:'#e5dcc4',de:'tela'})
 }
 k.caja(MADERA,{u:x,y:h.t+.015,w:w+.04,h:.055,v0:.02,v1:.075,b:.006,o:{c:'#8f6842'}})
}
// Puerta de casa de dos hojas: cuarterones abajo y cristal con reja arriba.
export function portal(k,{x,w,b,h,v}){
 const c='#80563d',n=w<1.15?1:2,t=b+h,alto=Math.min(h,2.25),g=.07
 for(const s of [-1,1])k.caja(MADERA,{u:x+s*(w/2-g/2),y:b,w:g,h,v0:v-.05,v1:v+.03,b:.006,o:{c,veta:'y'}})
 k.caja(MADERA,{u:x,y:t-g,w:w-2*g,h:g,v0:v-.05,v1:v+.03,b:.006,o:{c}})
 if(h-alto>.2){
   k.caja(MADERA,{u:x,y:b+alto-g,w:w-2*g,h:g,v0:v-.05,v1:v+.02,b:.006,o:{c}})
   k.cara(VIDRIO,[[x-w/2+g,b+alto,v-.02],[x+w/2-g,b+alto,v-.02],[x+w/2-g,t-g,v-.02],[x-w/2+g,t-g,v-.02]],{a:1})
 }
 const top=b+alto-g,a=(w-2*g)/n,l=.1
 for(let j=0;j<n;j++){
   const u=x-w/2+g+a*(j+.5),z=v+.01
   for(const s of [-1,1])k.caja(MADERA,{u:u+s*(a-l)/2,y:b+.01,w:l-.004,h:top-b-.014,v0:z-.045,v1:z,b:.007,o:{c,veta:'y'}})
   for(const [y,q] of [[b+.01,.17],[b+.88,.12],[top-l,l-.004]])k.caja(MADERA,{u,y,w:a-2*l,h:q,v0:z-.045,v1:z,b:.007,o:{c}})
   k.caja(MADERA,{u,y:b+.18,w:a-2*l,h:.7,v0:z-.045,v1:z-.01,b:.035,o:{c:mezcla(c,.93),veta:'y'}})
   const u0=u-a/2+l,u1=u+a/2-l,y0=b+1,y1=top-l
   k.cara(VIDRIO,[[u0,y0,z-.03],[u1,y0,z-.03],[u1,y1,z-.03],[u0,y1,z-.03]],{a:1})
   const m=Math.max(2,Math.round((u1-u0)/.09))
   for(let q=1;q<m;q++)k.tubo(VARIO,[[u0+(u1-u0)*q/m,y0,z-.012],[u0+(u1-u0)*q/m,y1,z-.012]],.007,{c:forja})
 }
 k.tubo(VARIO,[[x+(n>1?.06:w*.3),b+.95,v+.045],[x+(n>1?.06:w*.3),b+1.3,v+.045]],.013,{c:'#c9a35c',de:'laton'})
}
// Cancela de hierro delante de una puerta acristalada.
export function cancela(k,h,v,r){
 const {x,w,b,t}=h,z=v+.05,o={c:forja,de:'hierro'},barra=(u,y,a,e,g=.016)=>k.caja(VARIO,{u,y,w:a,h:e,v0:z-g,v1:z+g,b:.003,o})
 for(const s of [-1,1])barra(x+s*(w/2-.025),b,.05,t-b,.022)
 for(const y of [b,b+.62,Math.min(b+2.02,t-.3),t-.05])barra(x,y,w-.08,.045,.02)
 k.caja(VARIO,{u:x,y:b+.05,w:w-.1,h:.57,v0:z-.012,v1:z,b:.02,o:{c:'#1d2023',de:'hierro'}})
 const n=Math.max(4,Math.round(w/.135))
 for(let j=1;j<n;j++){
   const u=x-w/2+w*j/n
   k.tubo(VARIO,[[u,b+.66,z],[u,t-.05,z]],.0085,o)
   if(j%2)k.tubo(VARIO,aro(u,b+1.34,z,w/n*.92,.14,12),.0065,{...o,cerrado:true})
 }
 k.cara(VIDRIO,[[h.l,b+.6,v-.04],[h.r,b+.6,v-.04],[h.r,t,v-.04],[h.l,t,v-.04]],{a:1})
 k.caja(VARIO,{u:x+w/2-.1,y:b+1.0,w:.05,h:.17,v0:z,v1:z+.028,b:.004,o:{c:'#8f8a7e',de:'zinc'}})
 k.tubo(VARIO,[[x+w/2-.1,b+1.1,z+.025],[x+w/2-.1,b+1.1,z+.06],[x+w/2-.2,b+1.1,z+.06]],.009,{c:'#c0a05c',de:'laton'})
}
// Reja fija delante de una ventana de la planta baja.
export function reja(k,h){
 const {x,w,b,t}=h,z=.045,o={c:forja,de:'hierro'},n=Math.max(3,Math.round(w/.12))
 for(const y of [b+.04,(b+t)/2,t-.06])k.caja(VARIO,{u:x,y,w:w+.08,h:.03,v0:z-.006,v1:z+.006,o})
 for(let j=0;j<=n;j++)k.tubo(VARIO,[[x-w/2+w*j/n,b+.01,z],[x-w/2+w*j/n,t-.01,z]],.0075,o)
 for(const s of [-1,1])for(const y of [b+.055,t-.045])k.caja(VARIO,{u:x+s*(w/2+.03),y:y-.012,w:.024,h:.024,v1:z,o})
}
