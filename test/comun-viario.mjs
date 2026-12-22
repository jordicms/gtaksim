// Comprobaciones comunes de los lotes de viario D4 y siguientes. Cada archivo
// de prueba carga la ciudad una vez y llama a las que necesita.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {jump} from '../src/trips.js'
import {edge,outer,opening,rise} from '../src/viario/curbs.js'
import {runningLane} from '../src/viario/traffic.js'
import {publicSurfaces} from '../src/viario/surfaces.js'

export function ciudad(nombre,dentro){
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 const {viario,height}=map.street=survey(map),lote=viario[nombre],game=simulation(map)
 return {map,viario,height,lote,game,dentro,run:id=>lote.runs.get(id),
   propias:game.net.edges.filter(e=>lote.runs.has(e.r.id)&&e.r.via&&dentro(...e.from.p)&&dentro(...e.to.p))}
}
const cerca=(u,v,e,m)=>assert.ok(Math.abs(u-v)<e,m+': '+u+' y '+v)

export function casillas(dentro,lista,[x0,x1,z0,z1]){
 const v=new Set()
 for(let x=x0-179.5;x<x1+180;x+=2)for(let z=z0-179.5;z<z1+180;z+=2)
   if(dentro(x,z))v.add(Math.floor(x/180)+','+Math.floor(z/180))
 assert.deepEqual([...v].sort(),lista.slice().sort())
}

// Mismo eje, ancho, acera y cota a los dos lados de un límite entre lotes.
export function empalmes({run},otro,ids,{acera=.06}={}){
 for(const id of ids){
   const a=otro.runs.get(id),b=run(id)
   assert.ok(a&&b,'Falta un lado de '+id)
   const par=[0,a.length].flatMap(s=>[0,b.length].map(t=>[s,t])).find(([s,t])=>dist(a.at(s),b.at(t))<.01)
   assert.ok(par,'Sin empalme en '+id)
   for(const k of [-1,1]){
     cerca(edge(a,par[0],k),edge(b,par[1],k),.02,id+' bordillo '+k)
     cerca(outer(a,par[0],k),outer(b,par[1],k),acera,id+' trasdós '+k)
     cerca(rise(a,par[0],k),rise(b,par[1],k),.012,id+' cota '+k)
   }
 }
}

export function rasantes({lote,height},tope=.1){
 for(const r of lote.runs.values())for(let i=0;i<r.length-.5;i+=.5){
   const u=r.at(i),v=r.at(i+.5),y=r.deck??height,g=2*Math.abs(y(...u)-y(...v))
   assert.ok(g<tope,r.id+' en '+u+' pendiente '+g)
 }
}

// Toda acera de más de 1,15 m deja un hueco de 64 cm para andar.
export function aceras({lote,game},minimo){
 let libres=0
 const cortes=[]
 for(const r of lote.runs.values())for(const k of [-1,1])for(let t=1;t<r.length-1;t+=1){
   const lo=edge(r,t,k),hi=outer(r,t,k)
   if(opening(r,t,k)||hi-lo<1.15)continue
   let ok=false
   for(let d=lo+.32;d<=hi-.32+1e-9&&!ok;d+=.05)ok=game.walkable(r.at(t,k*d),.32)
   if(ok)libres++
   else cortes.push(r.id+' lado '+k+' en '+r.at(t,k*(lo+hi)/2).map(v=>v.toFixed(1)))
 }
 assert.deepEqual(cortes,[])
 assert.ok(libres>minimo,libres+' m')
}

export function carriles({game,propias},minimo){
 let n=0
 const mal=[]
 for(const e of propias){
   const l=dist(e.from.p,e.to.p)
   for(const [a,b] of e.r.one?[[e.from,e.to]]:[[e.from,e.to],[e.to,e.from]]){
     const d=runningLane(e,a,.4),g=yaw(a.p,b.p)
     for(let s=0;s<=l;s+=.5){
       const p=move(a.p,g,s,d)
       if(!game.safe(p,.95))mal.push(e.r.id+' en '+p.map(v=>v.toFixed(1)))
       n++
     }
   }
 }
 assert.deepEqual(mal,[])
 assert.ok(n>minimo,n)
}

export function dosSentidos({propias},ids){
 let n=0
 for(const e of propias)if(ids.includes(e.r.id)){
   const [u,v]=[runningLane(e,e.from,.5),runningLane(e,e.to,.5)]
   assert.ok(u+v>2.6,e.r.id+' separa los carriles '+(u+v))
   n++
 }
 assert.ok(n)
}

export function cebras({map,lote,game,dentro},cuantas){
 assert.equal(lote.marks.length,cuantas)
 for(const m of lote.marks){
   for(let d=m.enter-.5;d<=m.leave+.5;d+=.25)assert.ok(game.safe(move(m.p,m.a,0,d),.3),m.id+' '+move(m.p,m.a,0,d))
   assert.equal(lote.marks.filter(n=>dist(n.p,m.p)<4).length,1)
 }
 for(const [x,z] of map.crossings)if(dentro(x,z)&&lote.marks.some(m=>dist(m.p,[x,z])<3.1))assert.ok(lote.repainted.has(x+','+z))
}

export function locales({game,dentro},minimo){
 const lista=JSON.parse(readFileSync('data/locales.json')).filter(l=>dentro(...l.p))
 assert.ok(lista.length>=minimo,lista.length)
 for(const l of lista){
   if(l.walk)assert.ok(game.walkable(l.walk,.3),l.id+' a pie')
   if(l.point)assert.ok(game.safe(l.point,1.35),l.id+' en coche')
 }
}

export function losetas({lote,height}){
 const puntos=[],nada={tri(){},quad(){}}
 const paving={tri:(...v)=>puntos.push(...v.slice(0,3)),quad:(...v)=>puntos.push(...v.slice(0,4))}
 // Las calles de losa entran hasta el eje del cruce. Su lote pinta el asfalto encima.
 const runs=new Map([...lote.runs].filter(([,r])=>r.kind!=='b1-adoquin'))
 publicSurfaces({viario:{...lote,runs,corners:[]},asphalt:nada,paving,paint:nada,gravel:nada,height,strip(){}})
 const mal=[]
 for(const r of runs.values()){
   const {p}=r,x0=Math.min(...p.map(q=>q[0]))-1,x1=Math.max(...p.map(q=>q[0]))+1
   const z0=Math.min(...p.map(q=>q[1]))-1,z1=Math.max(...p.map(q=>q[1]))+1
   for(const [x,y,z] of puntos){
     if(x<x0||x>x1||z<z0||z>z1||y<height(x,z))continue
     const q=r.project(x,z)
     if(q.d>r.w/2-.05||q.s<9||q.s>r.length-9)continue
     if(opening(r,q.s,1)&&opening(r,q.s,-1))continue
     mal.push(r.id+' en '+[x,z].map(v=>v.toFixed(1)))
   }
 }
 assert.deepEqual(mal,[])
}

export function junto(game,p){
 game.resetTrafficClock()
 jump(game,{point:[-1000,300],walk:p,look:1,time:943})
}

// Tráfico con la semilla de siempre: nadie se queda de morro.
export function fluye({game},jugador,centro,{segundos=40,tope=20,radio=45}={}){
 junto(game,jugador)
 const vistos=new Set()
 for(let i=0;i<segundos*20;i++){
   game.tick(.05,{})
   for(const v of game.traffic)if(v.e&&dist(v.p,centro)<radio){
     vistos.add(v)
     assert.ok(!(v.held>tope),v.e.r.id+' parado en '+v.p)
   }
 }
 assert.ok(vistos.size>8,'Pasan '+vistos.size)
}
