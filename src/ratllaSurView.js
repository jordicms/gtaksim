import {box} from './art.js'
import {beachPoint} from './airfield.js'
import {inicioSur,finSur,atSur,bordillo,aparca,carrilA,carrilB,paseoB,cespedB,enBoca,pasoSur,azules,contenedoresSur,
 palmerasSur,canariasSur,arenaSur,bancosSur,columnasSur,farolasSur,muroSur,plazaAzul,borde} from './ratllaSur.js'

export const ROJO='#95504a',CREMA='#e6d9cb',TIERRA='#86695a',GRAVA='#53575c',CESPED='#76865a'
const blanco='#fbf6e5',cinta='#ddd6c6'

// De la rotonda a l'Anguila. Las bandas comparten vértices y la última fila es ya
// la primera de la recta, para que no quede hueco en el quiebro.
export function ratllaSur({height,batch,small,asphalt,paving,gravel,paint,light,palmera,props,plants}){
 const punto=(z,d,h)=>{
   const [x,v]=z>=finSur?beachPoint(4,-d):atSur(z,d)
   return [x,height(x,v)+h,v]
 }
 const de=(f,z)=>typeof f==='number'?f:f(z)
 const cortes=(a,b,extra=[])=>{
   const r=[a,b,...extra.filter(z=>z>a&&z<b)]
   for(let z=Math.ceil(a/2)*2;z<b;z+=2)r.push(z)
   return [...new Set(r)].sort((p,q)=>p-q)
 }
 function banda(capa,da,db,h,c,a=inicioSur,b=finSur){
   const z=cortes(a,b)
   for(let i=1;i<z.length;i++)
     capa.quad(punto(z[i-1],de(da,z[i-1]),h),punto(z[i],de(da,z[i]),h),punto(z[i],de(db,z[i]),h),punto(z[i-1],de(db,z[i-1]),h),c,(z[i]-z[i-1])/6,1)
 }
 function canto(d,h,c=cinta,a=inicioSur,b=finSur){
   const z=cortes(a,b)
   for(let i=1;i<z.length;i++){
     const f=k=>e=>de(d,e)+k
     banda(paving,f(-.09),f(.09),h,c,z[i-1],z[i])
     paving.quad(punto(z[i-1],f(-.09)(z[i-1]),-.04),punto(z[i],f(-.09)(z[i]),-.04),punto(z[i],f(-.09)(z[i]),h),punto(z[i-1],f(-.09)(z[i-1]),h),c,1,1)
   }
 }
 function pieza(b,forma,c,z,d,y,w,h,l,giro=0,rx=0){
   const [x,v,a]=atSur(z,d);b.add(forma,c,x,height(x,v)+y,v,w,h,l,a+giro,rx)
 }
 const caja=(...a)=>pieza(batch,box,...a)
 // Calzada de los dos lados hasta el aparcamiento.
 banda(asphalt,3,aparca,.004,'#ffffff')
 const tierra=z=>z<4332?-6.4-3.1*(4332-z)/12:-6.4
 banda(asphalt,tierra,-3,.004,'#ffffff')
 // Acera de tierra, con las bocas a ras.
 const tramos=[];let a=inicioSur
 for(let z=inicioSur;z<=finSur;z+=.4)if(enBoca(z)!==enBoca(z-.4)&&z>inicioSur){if(!enBoca(z-.4))tramos.push([a,z]);else a=z}
 if(!enBoca(finSur))tramos.push([a,finSur-.01])
 for(const [p,q] of tramos){
   banda(paving,-9,tierra,.11,'#d9cdbb',p,q)
   banda(paving,z=>tierra(z)-.17,tierra,.118,cinta,p,q)
   const z=cortes(p,q)
   for(let i=1;i<z.length;i++)paving.quad(punto(z[i-1],tierra(z[i-1]),-.04),punto(z[i],tierra(z[i]),-.04),punto(z[i],tierra(z[i]),.118),punto(z[i-1],tierra(z[i-1]),.118),cinta,1,1)
 }
 banda(asphalt,-11.5,-6.3,.005,'#ffffff',4350.5,4361.2)
 // Del aparcamiento al mar: tierra con grava, carril rojo, paseo y césped.
 banda(gravel,aparca,z=>carrilA(z)-1.15,.1,TIERRA)
 banda(gravel,z=>Math.max(aparca(z)+.1,carrilA(z)-1.2),z=>carrilA(z)-.12,.112,GRAVA,inicioSur,4360)
 banda(gravel,z=>carrilA(z)-1.2,z=>carrilA(z)-.12,.112,GRAVA,4374,finSur)
 canto(aparca,.115);canto(z=>carrilA(z)-.03,.122)
 banda(paving,carrilA,carrilB,.105,ROJO)
 banda(paving,carrilB,paseoB,.103,CREMA)
 banda(gravel,paseoB,cespedB,.085,CESPED,4334,finSur)
 canto(paseoB,.118)
 for(let z=4366;z<finSur-2;z+=4)banda(paint,e=>(carrilA(e)+carrilB(e))/2-.05,e=>(carrilA(e)+carrilB(e))/2+.05,.122,blanco,z,z+2)
 for(let z=4374;z<finSur-1;z+=3)banda(paint,3.5,3.6,.024,blanco,z,z+1.5)
 // Paso de peatones: refugio claro y cebra sobre el carril.
 banda(paving,3.62,z=>carrilA(z)-.1,.114,CREMA,pasoSur-2,pasoSur+2)
 for(let i=0;i<4;i++)banda(paint,z=>carrilA(z)+.25+i*.95,z=>carrilA(z)+.75+i*.95,.128,blanco,pasoSur-1.8,pasoSur+1.8)
 // Plazas reservadas, azules.
 for(const z of azules){
   banda(paint,3.65,5.5,.02,'#5b9bd0',z-2.4,z+2.4)
   for(const s of [-1,1])banda(paint,3.65,5.5,.026,blanco,z+s*2.4-.05,z+s*2.4+.05)
 }
 for(const [p,q] of muroSur)for(let z=p;z<q-.5;z+=3.3){
   const l=Math.min(3.3,q-z),m=z+l/2
   caja('#efe9dc',m,-9.1,.5,.26,1.1,l+.02)
   caja('#f8f5ec',m,-9.1,1.1,.36,.1,l+.02)
   caja('#efe9dc',z+.2,-9.1,.86,.4,1.82,.4)
   if(p>4350)caja('#a4513f',m,-8.95,.16,.04,.32,l)
   for(let i=0;i<3;i++)pieza(small,box,'#f8f5ec',m,-9.1,1.3+i*.17,.05,.06,l)
   pieza(batch,plants.Seto,0xffffff,m,-10,1.25,1.2,1.7,l)
 }
 for(const [i,z] of contenedoresSur.entries()){
   caja(i?'#4c8a66':'#6d7176',z,-5.25,.68,1.15,1.2,1.75)
   caja(i?'#3f7757':'#6b4a3c',z,-5.25,1.34,1.22,.16,1.82)
 }
 for(const [z,d] of palmerasSur)palmera(atSur(z,d),8+.9*Math.sin(z),'abanico')
 for(const [z,d] of canariasSur)palmera(atSur(z,d),5.4,'canaria')
 for(const [z,d] of arenaSur)palmera(atSur(z,d),5.2+.9*Math.sin(z*2.1+d),'abanico')
 for(const [z,d] of columnasSur)light(atSur(z,d),1)
 for(const [z,d] of farolasSur)light(atSur(z,d),0)
 for(const [z,d] of bancosSur)pieza(batch,props.Banco,0xffffff,z,d,.105,1,1,1,Math.PI/2)
}

// Plaza de mosaico azul: vía de autocares, jardineras de grava y losas de cerámica.
export function plazaMar({item,pave,post,box,asphalt,paving,gravel,paint,punto,palmera,rng}){
 const [a,b]=plazaAzul,m=(a+b)/2
 pave(asphalt,3.5,-18.25,.108,'#e7eaf0',a+4,b-4)
 for(const t of [a-1,b-5]){
   pave(asphalt,4.7,-5.9,.116,'#ffffff',t-2,t+6)
   for(let i=0;i<9;i++)pave(paint,3.9,-14.1,.12,blanco,t-2+i*1.05,t-1.5+i*1.05)
 }
 // Losas: base clara y una de cada dos, azul.
 for(let t=a-7;t<b+7;t+=2){
   const p=borde(t),q=borde(t+2),f=Math.min(p,q)-.1,c=t<a+4||t>=b-4?16.2:21
   // La base sigue el borde del césped; las losas enteras quedan dentro.
   if(Math.max(p,q)>c)paving.quad(punto(t,c,.112),punto(t,Math.max(c,p),.112),punto(t+2,Math.max(c,q),.112),punto(t+2,c,.112),'#f3f1ea',1,1)
   for(let u=0;u<2;u++)for(let d=c;d<f-1.01;d+=1.02){
     const q=rng();if(q>(c>20?.52:.2))continue
     paving.quad(punto(t+u,d,.118),punto(t+u,d+1,.118),punto(t+u+.98,d+1,.118),punto(t+u+.98,d,.118),q<.36?'#93b9e2':'#bdd3ec',1,1)
   }
 }
 pave(paving,1.1,-20.5,.111,CREMA,a+4,b-4)
 for(const [t,l] of [[a+9,5],[a+27,7],[a+38,5],[a+68,5]]){
   item(box,cinta,t+l/2,-20.5,.17,1.2,.14,l+.2);item(box,GRAVA,t+l/2,-20.5,.2,1,.12,l)
 }
 for(let i=0;i<4;i++)post('#e4e7e6',m-6+i*2.4,-28.9,9.2,.1,.055)
 palmera(a+14,-28.6,5.6,'canaria')
 for(const t of [b-14,b-8.5])palmera(t,-28.2,5.4,'abanico')
}
