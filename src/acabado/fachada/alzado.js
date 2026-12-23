import {axes,opening,rows} from '../../parcelasA/relieve.js'
import {Vector3} from 'three'
import {random} from '../../geo.js'
import {Taller,luzAmbiente} from './piezas.js'

// Levanta en volumen el mismo registro medido que hoy se pinta como una lámina:
// huecos, zócalo, impostas, balcones, bajantes y alero. Lo que no está en el
// registro (molduras finas, cables, aparatos) va en `vida` y es estimado.
const HONDO=.19,MADERA='madera',PIEDRA='piedra',REVOCO='revoco',VARIO='vario',VIDRIO='vidrio'
const frente=new Vector3(0,0,1)
const roble='#80593f',forja='#26282b',cable='#2b2a29'

export function alzado(block,i,spec,vida={}){
 const a=axes(block,i),{length,level,levels,height,at}=a,r=random(Math.round(Math.abs(block.p[i][0]*71+block.p[i][1]*13)))
 const mitad=length/2,zocalo=spec.dado?.[1]??0,cal=spec.trim??'#e6dfcd'
 const huecos=[]
 for(let n=0;n<levels;n++)for(const slot of n?rows(spec,n):spec.ground||[]){
   const o=opening(slot,a,n,spec)
   huecos.push({...o,n,l:o.x-o.w/2,r:o.x+o.w/2,b:o.y,t:o.y+o.h})
 }
 const balcones=[]
 for(let n=0;n<levels;n++)for(const [t,w,d,tipo,c,lo=1,hi=levels] of spec.rails||[])
   if(n>=lo&&n<=hi)balcones.push({x:at(t),w:w+.1,d:d+.09,y:n*level,tipo,c,n})
 const vuelos=[[-mitad-.3,mitad+.3,height-.17,height+.2,.36],...balcones.map(b=>[b.x-b.w/2,b.x+b.w/2,b.y-.13,b.y+.04,b.d])]
 const luz=luzAmbiente(huecos,vuelos),k=new Taller(a.point,luz)

 // Muro: rejilla con los cantos de cada hueco, y las jambas hacia dentro.
 const bajo=Math.max(-.75,(block.foot??block.base-3)-a.bottom)
 const us=[...new Set([-mitad,mitad,...huecos.flatMap(h=>[h.l,h.r])].map(v=>+v.toFixed(4)))].sort((x,y)=>x-y)
 const ys=[...new Set([bajo,zocalo,height,...huecos.flatMap(h=>[h.b,h.t])].map(v=>+v.toFixed(4)))].sort((x,y)=>x-y)
 const uv=ps=>ps.map(([u,y])=>[(u+mitad)/length,(y-bajo)/(height-bajo)])
 for(let j=1;j<ys.length;j++)for(let q=1;q<us.length;q++){
   const x=(us[q]+us[q-1])/2,y=(ys[j]+ys[j-1])/2
   if(huecos.some(h=>x>h.l&&x<h.r&&y>h.b&&y<h.t))continue
   const p=[[us[q-1],ys[j-1],0],[us[q],ys[j-1],0],[us[q],ys[j],0],[us[q-1],ys[j],0]]
   k.cara(REVOCO,p,{c:y<zocalo?'#8f897d':spec.tone,uv:uv(p),a:1})
 }
 for(const h of huecos){
   const o={c:h.n?spec.tone:cal},m=h.n?REVOCO:PIEDRA,d=-HONDO-.05
   const w=ps=>k.cara(m,ps,{...o,uv:ps.map(()=>[-1,-1])})
   w([[h.l,h.b,0],[h.l,h.b,d],[h.l,h.t,d],[h.l,h.t,0]])
   w([[h.r,h.b,d],[h.r,h.b,0],[h.r,h.t,0],[h.r,h.t,d]])
   w([[h.l,h.t,d],[h.r,h.t,d],[h.r,h.t,0],[h.l,h.t,0]])
   w([[h.l,h.b,0],[h.r,h.b,0],[h.r,h.b,d],[h.l,h.b,d]])
 }

 // Zócalo de sillares: cada pieza con su canto, su tono y su pequeño resalto.
 if(zocalo){
   const filas=Math.round((zocalo+.1)/.37),alto=(zocalo+.1)/filas
   const recercos=huecos.filter(h=>!h.n).map(h=>({l:h.l-.16,r:h.r+.16,b:h.b-.1,t:h.t+.16}))
   for(let f=-1;f<filas;f++){
     const y=-.1+f*alto,z=y+alto,cortes=[]
     for(let u=-mitad-(f&1?.36:.05)-r()*.08;u<mitad;u+=.62+r()*.24)cortes.push(u)
     cortes.push(mitad+1)
     for(let j=1;j<cortes.length;j++){
       let trozos=[[Math.max(-mitad,cortes[j-1]),Math.min(mitad,cortes[j]),y,z]]
       for(const h of recercos)trozos=trozos.flatMap(([l,t,b,q])=>{
         if(t<=h.l||l>=h.r||q<=h.b||b>=h.t)return [[l,t,b,q]]
         return [[l,Math.min(t,h.l),b,q],[Math.max(l,h.r),t,b,q],[Math.max(l,h.l),Math.min(t,h.r),h.t,q]]
       }).filter(([l,t,b,q])=>t-l>.09&&q-b>.05)
       const tono=.86+r()*.26,cal=r()*.05
       const c=mezcla(spec.dado[0],tono,cal),v=.022+r()*.011
       for(const [l,t,b,q] of trozos)k.caja(PIEDRA,{u:(l+t)/2,y:b+.006,w:t-l-.012,h:q-b-.012,v1:v,b:.009,o:{c}})
     }
   }
   k.moldura(PIEDRA,-mitad,mitad,[[0,zocalo-.01],[.046,zocalo-.01],[.052,zocalo+.035],[.022,zocalo+.07],[0,zocalo+.075]],{c:cal})
 }

 // Impostas en cada forjado y cornisa de coronación, con perfil de verdad.
 if(spec.belt)for(let n=1;n<levels;n++){
   const y=n*level-.06
   if(Math.abs(y-zocalo)<.25&&zocalo>y)continue
   k.moldura(PIEDRA,-mitad,mitad,[[0,y],[.026,y+.006],[.03,y+.05],[.052,y+.075],[.055,y+.125],[.012,y+.16],[0,y+.165]],{c:mezcla(spec.belt,1.12)})
 }
 k.moldura(PIEDRA,-mitad,mitad,[[0,height-.36],[.028,height-.35],[.03,height-.27],[.075,height-.235],[.085,height-.175],[.15,height-.12],[.165,height-.05],[.165,height-.02]],{c:cal})
 if(spec.teja)alero(k,mitad,height,r)

 for(const h of huecos)hueco(k,h,{cal,r,balcon:balcones.find(b=>b.n===h.n&&Math.abs(b.x-h.x)<b.w/2),vida})
 for(const b of balcones)balcon(k,b,r,vida)
 for(const t of spec.pipes||[])bajante(k,at(t),height,levels,level)
 detalles(k,{at,level,mitad,height,huecos,zocalo,r},vida)
 return {geometrias:k.geometrias(),huella:huella({mitad,bajo,height,huecos,vuelos,luz,zocalo,vida,at,level,r}),
   marco:{punto:a.point,mitad,bajo,height,length},huecos,balcones}
}

function mezcla(hex,f,cal=0){
 const n=parseInt(hex.slice(1),16),p=[n>>16,n>>8&255,n&255].map((v,i)=>Math.max(0,Math.min(255,Math.round(v*f*(1+cal*(1-i))))))
 return '#'+p.map(v=>v.toString(16).padStart(2,'0')).join('')
}

// Bocas de teja árabe y tablero volado.
function alero(k,mitad,height,r){
 const y=height-.02,vuelo=.31,n=Math.round(2*mitad/.215)
 k.caja(PIEDRA,{u:0,y,w:2*mitad,h:.035,v1:vuelo-.05,o:{c:'#b98a66'}})
 for(let j=0;j<n;j++){
   const u=-mitad+(j+.5)/n*2*mitad,w=.083,c=['#b5673f','#a85a38','#c27a4f','#9c5a3d','#b98058'][Math.floor(r()*5)],fin=vuelo+r()*.025
   const arco=(g,ra,v)=>[u+Math.cos(g)*ra,y+.04+Math.sin(g)*ra*.72+(vuelo-v)*.27,v]
   for(let s=0;s<6;s++){
     const p=Math.PI*(1-s/6),q=Math.PI*(1-(s+1)/6),o={c,de:'barro'}
     k.cara(VARIO,[arco(p,w,fin),arco(q,w,fin),arco(q,w,-.12),arco(p,w,-.12)],o)
     k.cara(VARIO,[arco(p,w-.014,fin),arco(q,w-.014,fin),arco(q,w,fin),arco(p,w,fin)],o)
     k.cara(VARIO,[arco(q,w-.014,fin),arco(p,w-.014,fin),arco(p,w-.014,.05),arco(q,w-.014,.05)],{...o,a:.22})
   }
 }
}

function hueco(k,h,{cal,r,balcon,vida}){
 const {l,r:d,b,t,x,w,h:alto,name,n}=h,v=-HONDO,portal=!n&&h.metal
 // Recerco de piedra: jambas, dintel con clave y, si es ventana, vierteaguas.
 const g=n?.115:.15,sale=n?.032:.05,o={c:cal}
 if(!n){
   for(const s of [-1,1])k.caja(PIEDRA,{u:x+s*(w/2+g/2),y:b,w:g,h:alto,v1:sale,b:.012,o})
   k.caja(PIEDRA,{u:x,y:t,w:w+2*g+.03,h:g+.02,v1:sale+.012,b:.012,o})
   k.caja(PIEDRA,{u:x,y:b-.13,w:w+.2,h:.13,v0:v,v1:.13,b:.014,o:{c:'#b9b2a4'}})
 }else{
   // Recerco fino de cal, y peldaño que sobresale por debajo de la puerta.
   for(const s of [-1,1])k.caja(PIEDRA,{u:x+s*(w/2+g/2),y:b,w:g,h:alto,v1:sale*.7,b:.01,o})
   k.caja(PIEDRA,{u:x,y:t,w:w+2*g,h:g,v1:sale*.7,b:.01,o})
   k.caja(PIEDRA,{u:x,y:b-.05,w:w+(balcon?0:.18),h:.05,v0:v,v1:balcon?.02:.075,b:.008,o:{c:'#c2b6a0'}})
 }
 // La habitación: paredes en penumbra, cortina y vidrio delante.
 const encendida=vida.encendidas?.includes(n)
 const fondo=v-(n?1.5:1.1),oscuro={c:n?'#7b6d5b':'#4f463c',de:encendida?'encendido':'yeso',a:.2}
 k.cara(VARIO,[[l-.2,b,fondo],[d+.2,b,fondo],[d+.2,t+.1,fondo],[l-.2,t+.1,fondo]],oscuro)
 k.cara(VARIO,[[l-.02,b,fondo],[l-.02,b,v-.05],[l-.02,t,v-.05],[l-.02,t,fondo]],oscuro)
 k.cara(VARIO,[[d+.02,b,v-.05],[d+.02,b,fondo],[d+.02,t,fondo],[d+.02,t,v-.05]],oscuro)
 k.cara(VARIO,[[l,b+.01,v-.05],[d,b+.01,v-.05],[d,b+.01,fondo],[l,b+.01,fondo]],{...oscuro,c:'#59422f'})
 if(portal)return cancela(k,h,v)
 const marco=.062,hoja=.075,mad={c:n?roble:'#765039'},tapa=n?0:.2
 // Cajón de persiana en la puerta de la calle.
 const alt=t-tapa
 for(const s of [-1,1])k.caja(MADERA,{u:x+s*(w/2-marco/2),y:b,w:marco,h:alto,v0:v-.05,v1:v+.035,b:.006,o:{...mad,veta:'y'}})
 k.caja(MADERA,{u:x,y:alt-marco,w:w-2*marco,h:marco,v0:v-.05,v1:v+.035,b:.006,o:mad})
 const util=w/2-marco,panel=n?.42:.72
 for(const s of [-1,1]){
   const c=x+s*util/2,z=v+.012,q={...mad,veta:'y'}
   for(const e of [-1,1])k.caja(MADERA,{u:c+e*(util-hoja)/2,y:b+.012,w:hoja-.004,h:alt-marco-b-.016,v0:z-.045,v1:z,b:.007,o:q})
   for(const [y,a] of [[b+.012,.12],[b+panel,hoja],[alt-marco-hoja-.004,hoja]])k.caja(MADERA,{u:c,y,w:util-2*hoja,h:a,v0:z-.045,v1:z,b:.007,o:mad})
   // Cuarterón rehundido con su bisel.
   k.caja(MADERA,{u:c,y:b+.15,w:util-2*hoja-.01,h:panel-.16,v0:z-.045,v1:z-.012,b:.028,o:{...q,c:mezcla(mad.c,.94)}})
   const u0=c-util/2+hoja,u1=c+util/2-hoja,y0=b+panel+hoja,y1=alt-marco-hoja
   k.cara(VIDRIO,[[u0,y0,z-.022],[u1,y0,z-.022],[u1,y1,z-.022],[u0,y1,z-.022]],{})
   if(n)visillo(k,u0-.02,u1+.02,y0-.03,y1,z-.11,s,r,encendida)
 }
 k.tubo(VARIO,[[x+.045,b+1.02,v+.02],[x+.045,b+1.02,v+.06],[x+.13,b+1.01,v+.06]],.009,{c:'#b08d4c',de:'laton'})
 if(!n)enrollable(k,x,w-.06,t,v+.075,.62,r)
 else if(name==='mallorquin')alicantina(k,h,balcon,r)
}

function visillo(k,l,r,b,t,v,s,rnd,encendida){
 const n=18,fase=rnd()*6
 const p=(j,y)=>{const f=j/n;return [l+(r-l)*f,y,v+.018*Math.sin(f*26+fase)*(y===b?1.5:.7)]}
 for(let j=0;j<n;j++)k.cara(VARIO,[p(j,b),p(j+1,b),p(j+1,t),p(j,t)],{c:j%2?'#efe8da':'#ddd4c2',de:encendida?'encendido':'tela',a:.6})
}

// Persiana enrollable de lamas: caja arriba y un tramo bajado.
function enrollable(k,x,w,t,v,baja,r){
 const n=Math.round(baja/.047)
 for(let j=0;j<n;j++){
   const y=t-.01-(j+1)*.047,c=mezcla('#d08a5e',.92+r()*.16)
   k.cara(MADERA,[[x-w/2,y+.006,v-.008],[x+w/2,y+.006,v-.008],[x+w/2,y+.026,v+.004],[x-w/2,y+.026,v+.004]],{c})
   k.cara(MADERA,[[x-w/2,y+.026,v+.004],[x+w/2,y+.026,v+.004],[x+w/2,y+.047,v-.006],[x-w/2,y+.047,v-.006]],{c})
   k.cara(MADERA,[[x-w/2,y,v-.022],[x+w/2,y,v-.022],[x+w/2,y+.006,v-.008],[x-w/2,y+.006,v-.008]],{c:'#4a2c1c',a:.35})
 }
 k.caja(MADERA,{u:x,y:t-.04-n*.047,w,h:.035,v0:v-.02,v1:v+.008,b:.005,o:{c:'#b06c45'}})
 for(const s of [-1,1])k.caja(VARIO,{u:x+s*(w/2+.012),y:t-1.75,w:.03,h:1.75,v0:v-.03,v1:v+.018,o:{c:'#5b4435',de:'plastico'}})
}

// Persiana alicantina de cadenilla. En la planta principal cae por fuera de la
// barandilla; arriba está a media altura, con el rollo atado.
function alicantina(k,h,balcon,r){
 const w=h.w+.06,x=h.x,paso=.036,fuera=h.n===1&&balcon,camino=[]
 const recto=fuera?1.18:1.28,v0=.048
 for(let s=0;s<recto;s+=paso)camino.push([h.t+.03-s,v0+.012*Math.sin(s*2.2)])
 if(fuera){
   const [y0,z0]=camino.at(-1),y1=balcon.y+1.045,z1=balcon.d+.03,n=Math.ceil(Math.hypot(y0-y1,z1-z0)/paso)
   for(let j=1;j<=n;j++){const f=j/n;camino.push([y0+(y1-y0)*f-.035*Math.sin(f*Math.PI),z0+(z1-z0)*f])}
   for(let s=paso;s<.46;s+=paso)camino.push([y1-s,z1+.022+.01*Math.sin(s*9)])
 }
 for(let j=1;j<camino.length;j++){
   const [y,z]=camino[j-1],[q,u]=camino[j],e=Math.hypot(q-y,u-z)||1,ny=(u-z)/e,nz=(y-q)/e,c=mezcla('#b98b5c',.84+r()*.26)
   const p=(f,g,s)=>[x+s*w/2,y+(q-y)*f+ny*g,z+(u-z)*f+nz*g]
   k.cara(MADERA,[p(.94,.001,-1),p(.94,.001,1),p(.5,.009,1),p(.5,.009,-1)],{c})
   k.cara(MADERA,[p(.5,.009,-1),p(.5,.009,1),p(.06,.001,1),p(.06,.001,-1)],{c})
 }
 const cinta=camino.map(([y,z])=>[y,z+.012])
 for(const s of [-.36,-.12,.12,.36])k.tubo(VARIO,cinta.filter((_,j)=>j%4===0).map(([y,z])=>[x+s*w,y,z]),.0045,{lados:4,c:'#5d4630',de:'tela'})
 if(!fuera){
   const [y,z]=camino.at(-1)
   k.tubo(MADERA,[[x-w/2,y-.07,z+.02],[x+w/2,y-.07,z+.02]],.078,{lados:12,c:'#a97c50',de:'tela'})
   for(const s of [-.27,.27])k.tubo(VARIO,[[x+s*w,h.t+.02,.08],[x+s*w,y,z+.1],[x+s*w,y-.09,z+.1],[x+s*w,y-.15,z+.02]],.005,{lados:4,c:'#e5dcc4',de:'tela'})
 }
 k.caja(MADERA,{u:x,y:h.t+.015,w:w+.04,h:.055,v0:.02,v1:.075,b:.006,o:{c:'#8f6842'}})
}

// Cancela de hierro delante de una puerta acristalada.
function cancela(k,h,v){
 const {x,w,b,t}=h,z=v+.05,o={c:forja,de:'hierro'},barra=(u,y,a,e,g=.016)=>k.caja(VARIO,{u,y,w:a,h:e,v0:z-g,v1:z+g,b:.003,o})
 for(const s of [-1,1])barra(x+s*(w/2-.025),b,.05,t-b,.022)
 for(const y of [b,b+.62,b+2.02,t-.05])barra(x,y,w-.08,.045,.02)
 k.caja(VARIO,{u:x,y:b+.05,w:w-.1,h:.57,v0:z-.012,v1:z,b:.02,o:{c:'#1d2023',de:'hierro'}})
 const n=8
 for(let j=1;j<n;j++){
   const u=x-w/2+w*j/n
   k.tubo(VARIO,[[u,b+.66,z],[u,b+2.02,z]],.0085,o)
   k.tubo(VARIO,[[u,b+2.06,z],[u,t-.05,z]],.0085,o)
   if(j%2)k.tubo(VARIO,aro(u,b+1.34,z,w/n*.92,.14),.0065,{...o,lados:5,cerrado:true})
 }
 k.cara(VIDRIO,[[h.l,b+.6,v-.04],[h.r,b+.6,v-.04],[h.r,t,v-.04],[h.l,t,v-.04]],{})
 k.caja(VARIO,{u:x+w/2-.1,y:b+1.0,w:.05,h:.17,v0:z,v1:z+.028,b:.004,o:{c:'#8f8a7e',de:'zinc'}})
 k.tubo(VARIO,[[x+w/2-.1,b+1.1,z+.025],[x+w/2-.1,b+1.1,z+.06],[x+w/2-.2,b+1.1,z+.06]],.009,{c:'#c0a05c',de:'laton'})
}
const aro=(u,y,v,a,b,n=12)=>Array.from({length:n},(_,j)=>[u+Math.cos(j/n*2*Math.PI)*a,y+Math.sin(j/n*2*Math.PI)*b,v])

function balcon(k,{x,w,d,y,n},r,vida){
 const o={c:forja,de:'hierro'}
 // Losa con boca moldurada y ménsulas.
 const L=x-w/2,R=x+w/2,canto=[[d-.05,y-.12],[d-.015,y-.1],[d-.02,y-.06],[d+.005,y-.035],[d+.005,y+.02]]
 const piedra={c:'#d8cfbb'}
 for(let j=1;j<canto.length;j++){
   const [a,b]=canto[j-1],[c,e]=canto[j],i=a-d,q=c-d
   k.cara(PIEDRA,[[L-i,b,a],[R+i,b,a],[R+q,e,c],[L-q,e,c]],piedra)
   k.cara(PIEDRA,[[L-i,b,0],[L-i,b,a],[L-q,e,c],[L-q,e,0]],piedra)
   k.cara(PIEDRA,[[R+i,b,a],[R+i,b,0],[R+q,e,0],[R+q,e,c]],piedra)
 }
 k.cara(PIEDRA,[[L+.05,y-.12,0],[R-.05,y-.12,0],[R-.05,y-.12,d-.05],[L+.05,y-.12,d-.05]],piedra)
 k.cara(PIEDRA,[[L,y+.02,d],[R,y+.02,d],[R,y+.02,0],[L,y+.02,0]],{c:'#a5705a'})
 const h=1.0,z=d-.035,A=L+.035,B=R-.035,recorrido=[[A,0],[A,z],[B,z],[B,0]]
 // Pasamanos y pletinas dan la vuelta a los tres lados.
 for(const [yy,a,g] of [[y+.075,.022,.006],[y+.27,.018,.005],[y+.82,.018,.005],[y+h,.042,.009]]){
   k.caja(VARIO,{u:x,y:yy-g,w:B-A+a,h:2*g,v0:z-a/2,v1:z+a/2,b:.002,o})
   for(const u of [A,B])k.caja(VARIO,{u,y:yy-g,w:a,h:2*g,v0:0,v1:z,o})
 }
 const m=Math.round((B-A)/.105)
 for(let j=0;j<=m;j++){
   const u=A+(B-A)*j/m,punta=j===0||j===m
   k.tubo(VARIO,[[u,y+.02,z],[u,y+h,z]],punta?.013:.0072,{...o,lados:punta?8:5})
   if(j<m){
     const c=u+(B-A)/m/2
     k.tubo(VARIO,aro(c,y+.545,z,(B-A)/m*.47,.13),.0055,{...o,lados:4,cerrado:true})
     k.tubo(VARIO,aro(c,y+.91,z,.036,.036,8),.005,{...o,lados:4,cerrado:true})
     k.tubo(VARIO,aro(c,y+.172,z,.036,.036,8),.005,{...o,lados:4,cerrado:true})
   }
 }
 for(const [u] of [[A],[B]])for(let j=1;j<3;j++)k.tubo(VARIO,[[u,y+.02,z*j/3],[u,y+h,z*j/3]],.0072,{...o,lados:5})
 for(const u of [A,B])k.tubo(VARIO,aro(u,y+h+.035,z,.026,.03,8),.012,{...o,lados:6,cerrado:true})
 // Macetas colgadas de la baranda en la segunda planta.
 if(vida.macetas&&n===2)for(const [f,flor] of [[.2,'#c8354a'],[.5,'#d9577c'],[.8,'#c8354a']])maceta(k,A+(B-A)*f,y+.62,z+.1,flor,r)
}

function maceta(k,x,y,v,flor,r){
 const n=10,anillo=(ra,yy)=>Array.from({length:n+1},(_,j)=>[x+Math.cos(j/n*2*Math.PI)*ra,yy,v-Math.sin(j/n*2*Math.PI)*ra])
 const [a,b,c,d]=[anillo(.062,y),anillo(.085,y+.14),anillo(.097,y+.14),anillo(.097,y+.175)],o={c:'#b0653f',de:'barro'}
 for(let j=0;j<n;j++)for(const [p,q] of [[a,b],[c,d]])k.cara(VARIO,[p[j+1],p[j],q[j],q[j+1]].reverse(),o)
 k.tubo(VARIO,aro(x,y+.12,v,.1,.012,8),.004,{c:forja,lados:4,cerrado:true})
 for(let j=0;j<46;j++){
   const g=r()*6.28,e=Math.sqrt(r())*.15,yy=y+.17+r()*.17-(e>.1?r()*.16:0),px=x+Math.cos(g)*e,pz=v+Math.sin(g)*e*.8,s=j<34?.034+r()*.022:.026
   const t=r()*6.28,c=j<34?['#4f7a38','#3f6a31','#6a8f45'][j%3]:flor,q=[Math.cos(t)*s,s*.5,Math.sin(t)*s]
   k.cara(VARIO,[[px-q[0],yy-q[1],pz-q[2]],[px+s*.5,yy-s*.35,pz+s*.6],[px+q[0],yy+q[1],pz+q[2]],[px-s*.5,yy+s*.5,pz+s*.2]],{c,de:'hoja'})
 }
}

function bajante(k,u,height,levels,level){
 const v=.082,o={c:'#8d877c',de:'zinc',lados:10}
 k.tubo(VARIO,[[u,height-.1,.2],[u,height-.25,.19],[u,height-.42,v],[u,2.1,v]],.045,o)
 // El último tramo es de fundición, como suele protegerse en la acera.
 k.tubo(VARIO,[[u,2.14,v],[u,.12,v],[u,.05,v+.07]],.054,{...o,c:'#6b6963',de:'hierro'})
 for(let y=2.1;y<height-.6;y+=1.35)k.tubo(VARIO,[[u,y,v],[u,y+.05,v]],.053,{...o,c:'#77736a'})
 for(let y=.8;y<height-.6;y+=1.35)k.caja(VARIO,{u,y,w:.13,h:.022,v1:v+.05,o:{c:'#6d6a63',de:'zinc'}})
}

// Lo que se acumula en cualquier fachada con años. Todo estimado.
function detalles(k,{at,level,mitad,height,huecos,zocalo},vida){
 if(vida.cables){
   const y=zocalo+.17
   for(const [dy,ra,c] of [[0,.013,cable],[.03,.009,'#4a4845'],[.052,.008,cable]]){
     const p=[]
     for(let j=0;j<=24;j++){const f=j/24;p.push([-mitad+2*mitad*f,y+dy-.018*Math.abs(Math.sin(f*Math.PI*5)),.03+ra])}
     k.tubo(VARIO,p,ra,{lados:5,c,de:'goma'})
   }
   for(let j=0;j<=5;j++)k.caja(VARIO,{u:Math.min(mitad-.02,Math.max(-mitad+.02,-mitad+2*mitad*j/5)),y:y-.02,w:.016,h:.09,v1:.055,o:{c:'#8e8b84',de:'zinc'}})
   const u=at(vida.cables)
   k.caja(VARIO,{u,y:y-.27,w:.17,h:.22,v1:.095,b:.012,o:{c:'#c9c6bd',de:'plastico'}})
   k.tubo(VARIO,[[u,y,.04],[u,y-.06,.045]],.011,{lados:5,c:cable,de:'goma'})
   k.tubo(VARIO,[[u+.05,y+.05,.035],[u+.06,level+1.4,.03],[u+.06,2*level+.55,.03]],.006,{lados:5,c:'#8a8171',de:'goma'})
 }
 if(vida.antena){
   const u=at(vida.antena),y=height+.1,v=-.75,o={c:'#a5a39c',de:'zinc',lados:5},alto=y+2.1
   k.tubo(VARIO,[[u,y,v],[u,alto,v]],.018,o)
   k.tubo(VARIO,[[u-.5,alto-.12,v],[u+.42,alto-.12,v]],.011,o)
   for(let j=0;j<8;j++)k.tubo(VARIO,[[u-.46+j*.12,alto-.12,v-.23+j*.012],[u-.46+j*.12,alto-.12,v+.23-j*.012]],.005,{...o,lados:4})
   k.tubo(VARIO,[[u+.02,alto-.2,v],[u+.03,y,v+.02]],.006,{lados:4,c:cable,de:'goma'})
 }
 if(vida.contador){
   const u=at(vida.contador)
   k.caja(VARIO,{u,y:.62,w:.36,h:.52,v1:.05,b:.006,o:{c:'#a9a79f',de:'zinc'}})
   k.caja(VARIO,{u,y:.65,w:.3,h:.46,v0:.05,v1:.058,b:.004,o:{c:'#b9b7ae',de:'zinc'}})
   k.caja(VARIO,{u:u+.11,y:.86,w:.022,h:.05,v0:.058,v1:.072,o:{c:'#55544f',de:'hierro'}})
 }
 if(vida.buzon){
   const u=at(vida.buzon)
   k.caja(VARIO,{u,y:1.32,w:.12,h:.21,v0:.03,v1:.052,b:.005,o:{c:'#c3bfb4',de:'zinc'}})
   for(let j=0;j<3;j++)k.caja(VARIO,{u:u+.02,y:1.36+j*.05,w:.03,h:.018,v0:.052,v1:.058,o:{c:'#3b3a37',de:'plastico'}})
 }
 if(vida.clima){
   const [t,n]=vida.clima,u=at(t),y=n*level+.72,v=.4,blanco={c:'#dedbd1',de:'plastico'}
   k.caja(VARIO,{u,y,w:.8,h:.56,v0:.11,v1:v,b:.018,o:blanco,fondo:true})
   for(let j=0;j<9;j++)k.tubo(VARIO,aro(u-.12,y+.28,v+.006,.03+j*.023,.03+j*.023,18),.0035,{lados:4,c:'#8f8c85',de:'plastico',cerrado:true})
   k.cara(VARIO,aroPlano(u-.12,y+.28,v+.002),{c:'#3a3a38',de:'plastico'})
   for(const s of [-1,1]){
     k.caja(VARIO,{u:u+s*.27,y:y-.035,w:.035,h:.035,v1:.42,o:{c:'#8d8a83',de:'zinc'}})
     k.tubo(VARIO,[[u+s*.27,y-.02,.38],[u+s*.27,y-.33,.02]],.012,{lados:5,c:'#8d8a83',de:'zinc'})
   }
   k.tubo(VARIO,[[u+.4,y+.14,.24],[u+.47,y+.13,.2],[u+.47,y+.3,.05],[u+.47,y+.62,.04]],.018,{c:'#e4e0d3',de:'goma'})
   k.tubo(VARIO,[[u+.33,y,.2],[u+.35,y-.18,.06],[u+.35,level+.17,.035]],.009,{lados:5,c:'#cfcabd',de:'plastico'})
 }
}
const aroPlano=(u,y,v)=>[[u-.17,y-.17,v],[u+.17,y-.17,v],[u+.17,y+.17,v],[u-.17,y+.17,v]]

// Un mapa pequeño del muro: luz ambiente (R), churretes y polvo (G) y
// humedad del arranque (B). Sale de dónde están los vuelos, no del azar.
function huella({mitad,bajo,height,huecos,vuelos,luz,zocalo,vida,at,level,r}){
 const W=96,H=160,px=new Uint8Array(W*H*4),churretes=[]
 for(const [l,d,b,,v] of vuelos.slice(1))for(const u of [l+.03,d-.03,l+.3,d-.35])churretes.push([u,b,.5+r()*.9,.025+r()*.04,v>.2?.75:.4])
 for(const h of huecos)if(h.n)for(const u of [h.l-.04,h.r+.04])churretes.push([u,h.b,.5+r()*.8,.03,.55])
 for(let j=0;j<16;j++)churretes.push([-mitad+r()*2*mitad,height-.34,.3+r()*1.3,.02+r()*.05,.2+r()*.35])
 if(vida.clima)churretes.push([at(vida.clima[0])+.35,vida.clima[1]*level+.6,1.1,.05,.8])
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const u=-mitad+(i+.5)/W*2*mitad,y=bajo+(j+.5)/H*(height-bajo),q=(j*W+i)*4
   let s=0
   for(const [cu,cy,largo,ancho,f] of churretes){
     const d=cy-y
     if(d<0||d>largo)continue
     s=Math.max(s,f*(1-d/largo)*Math.exp(-(((u-cu)/(ancho*(1+d*.5)))**2)))
   }
   px[q]=255*luz({x:u,y,z:.002},frente)
   px[q+1]=255*Math.min(1,s);px[q+2]=255*Math.max(0,1-Math.max(0,y)/.7);px[q+3]=255
 }
 return {px,W,H}
}
