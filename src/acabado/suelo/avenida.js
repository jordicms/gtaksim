import * as T from 'three'
import {random,collides} from '../../geo.js'
import {footprint,offset} from '../../ratlla.js'
import {Pieza,tinta} from './piezas.js'

// Mobiliario de la avenida de Castelló: farola de brazo, banco de listones y
// corro de piedra. Mismo sitio, altura y vuelo que las piezas sencillas de
// src/castelloView.js.
const {PI,cos,sin}=Math
const gris=tinta('#6f777a',.42),oscuro=tinta('#2f3839',.5),hierro=tinta('#343f41',.5),tornillo=tinta('#8d9596',.4)

// Báculo troncocónico de 7,2 m con el brazo hacia +X y la luminaria plana.
export function farolaBrazo(lejos){
 const p=new Pieza(),L=lejos?6:16,b=lejos?0:.01
 p.caja(.36,.03,.36,oscuro,{y:.012,b})
 p.torno([[.13,.02],[.128,1.2],[.118,1.27],[.074,1.3]],L,oscuro)
 p.torno([[.072,lejos?1.2:1.29],[.062,4],[.05,7.16],[.0,7.18]],L,gris)
 if(!lejos){
   for(const a of [-1,1])for(const c of [-1,1])p.torno([[0,.062],[.017,.06],[.017,.02]],6,tornillo,{x:a*.135,z:c*.135})
   // Portezuela de registro, en el lado de la acera.
   p.caja(.01,.42,.1,gris,{x:-.127,y:.72,b:.003});p.torno([[0,0],[.008,0],[.008,.004]],6,tornillo,{m:new T.Matrix4().makeRotationZ(PI/2).setPosition(-.132,.86,0)})
   for(const y of [7,7.12])p.torno([[.052,y-.025],[.066,y-.02],[.066,y+.02],[.052,y+.025]],L,oscuro)
 }
 p.tubo([[0,7.06,0],[.3,7.13,0],[.72,7.16,0]],.034,oscuro,lejos?4:10,lejos?2:8)
 // Luminaria: carcasa más fina hacia la punta, con aletas encima.
 p.caja(.88,.075,.36,oscuro,{x:1.07,y:7.13,rz:.02,b:lejos?0:.026})
 p.caja(.5,.05,.24,hierro,{x:.98,y:7.185,rz:.02,b:lejos?0:.018})
 if(!lejos)for(let k=0;k<6;k++)p.caja(.012,.036,.2,hierro,{x:.8+k*.07,y:7.215,b:0})
 return p.geometria('Farola de brazo')
}
export function vidrioBrazo(){
 const p=new Pieza()
 return p.caja(.66,.012,.27,[1,1,1,1],{x:1.1,y:7.089,rz:.02,b:0}).geometria('Vidrio de brazo',true)
}
// Banco de madera: costados de pletina, seis listones de asiento y tres de respaldo.
export function bancoListones(lejos){
 const p=new Pieza(),r=random(291),b=lejos?0:.005
 for(const x of [-.66,.66]){
   p.caja(.055,.4,.05,hierro,{x,y:.2,z:.19,b});p.caja(.055,.44,.05,hierro,{x,y:.2,z:-.19,b})
   p.caja(.055,.035,.5,hierro,{x,y:.415,z:.0,b});p.caja(.055,.56,.03,hierro,{x,y:.67,z:-.262,rx:-.16,b})
   if(!lejos)for(const z of [-.19,.19])p.caja(.11,.014,.12,hierro,{x,y:.008,z,b:.003})
 }
 const liston=(y,z,rx,h)=>{
   p.caja(1.82,.034,h,tinta('#8a5638',.72,.8+.32*r()),{y,z,rx,b:lejos?0:.008})
   if(!lejos)for(const x of [-.66,.66])p.torno([[.009,.003],[0,.004]],5,tornillo,{m:new T.Matrix4().makeRotationX(rx).setPosition(x,y+.017*cos(rx),z+.017*sin(rx))})
 }
 for(let k=0;k<6;k++)liston(.45,-.215+k*.088,0,.074)
 for(let k=0;k<3;k++)liston(.6+k*.128,-.232-k*.0205,PI/2-.16,.1)
 return p.geometria('Banco de listones')
}
// Corro de piedra alrededor del árbol grande de la plaza.
export function corro(lejos){
 const p=new Pieza(),L=lejos?14:40,g=tinta('#b7a58c',.86),t=tinta('#d8c8aa',.8)
 p.torno([[1.24,-.3],[1.22,.42],[1.2,.46]],L,g)
 p.torno([[1.2,.46],[1.29,.47],[1.31,.5],[1.31,.6],[1.28,.64],[.95,.65],[.93,.62],[.93,.5]],L,t)
 p.torno([[.94,.56],[.5,.62],[0,.64]],lejos?10:18,tinta('#6d5640',.98))
 return p.geometria('Corro de piedra')
}

export const formasAvenida=()=>({brazo:[farolaBrazo(),farolaBrazo(true)],listones:[bancoListones(),bancoListones(true)],corro:[corro(),corro(true)]})
// Las piezas de survey.castello que pide la ficha, con el giro de mobiliario.js.
export function sitiosAvenida(survey,quiere,dentro){
 const f=(tipo,si=true)=>(quiere.farolas==='castello'||quiere.bancos==='castello')&&si?(survey.castello?.fixtures??[]).filter(t=>t.type===tipo&&dentro(t.p)):[]
 return {
   fernandinas:f('lamp',quiere.farolas==='castello').filter(t=>t.fernandina).map(({p,a})=>({p,a:-a})),
   brazos:f('lamp',quiere.farolas==='castello').filter(t=>!t.fernandina).map(({p,a,k})=>({p,a:-a+(k<0?PI:0),foco:offset([...p,a],k*1.07,0)})),
   listones:f('bench',quiere.bancos==='castello').filter(t=>!t.flat).map(({p,a,w})=>({p,a:-a,w,caja:footprint([...p,a],w+.1,.75)})),
   corros:f('ring').map(({p,a})=>({p,a:-a})),
   alcorques:f('tree',quiere.alcorques).filter(t=>!t.grass).map(({p,a})=>({p,a:-a}))
 }
}
// Si una pieza suelta del juego es de las que se cambian.
export function eraDeAvenida({brazos,listones,corros,alcorques},{box,tube},junto){
 return (g,x,y,z,e,k)=>{
   if(g===tube&&junto(brazos,x,z,.02)||g===tube&&e[k]>.8&&junto(corros,x,z,.02))return true
   if(g!==box)return false
   if(e[k+5]<.12&&junto(alcorques,x,z,.02)&&!junto(corros,x,z,.02))return true
   if(brazos.some(b=>Math.abs(b.p[0]-x)<1.2&&Math.abs(b.p[1]-z)<1.2&&(Math.hypot(b.foco[0]-x,b.foco[1]-z)<.03||Math.hypot((b.p[0]*.57+b.foco[0]*.5)/1.07-x,(b.p[1]*.57+b.foco[1]*.5)/1.07-z)<.03)))return true
   return listones.some(b=>Math.abs(b.p[0]-x)<1.4&&Math.abs(b.p[1]-z)<1.4&&collides(b.caja,x,z,0))
 }
}
