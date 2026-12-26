// Vistas de la zona de la Torre a Voramar, para foto.mjs:
//   node scripts/acabado/vistas-voramar.mjs [prefijo] > vistas-voramar.json
import {readFileSync} from 'node:fs'
import {vistas} from './vistas-casco.mjs'
const vias=new Map(JSON.parse(readFileSync('data/benicassim.json','utf8')).roads.map(r=>[r.id,r.p]))
// Desde un punto de una vía (0 a 1) hacia uno de sus extremos, un poco a un lado.
const calle=(id,t,hacia=1,lado=2.4,hora=700,alto=3)=>{
 const p=hacia>0?vias.get(id):[...vias.get(id)].reverse(),l=[0]
 for(let i=1;i<p.length;i++)l.push(l[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
 const en=s=>{let i=1;while(i<p.length-1&&l[i]<s)i++;const u=(s-l[i-1])/(l[i]-l[i-1]||1);return [0,1].map(k=>p[i-1][k]+(p[i][k]-p[i-1][k])*u)}
 const s=l.at(-1)*(hacia>0?t:1-t),a=en(s),b=en(s+30),L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L*lado,(b[0]-a[0])/L*lado]
 return [...a.map((v,k)=>+(v+n[k]).toFixed(1)),...b.map(v=>+v.toFixed(1)),hora,74,1.7,alto]
}
const puntos={
 'torres-mas-vell':[-341,-1075,-352,-1030,700,74,1.7,14],
 'torres-sirera':[-381,-920,-330,-925,700,74,1.7,16],
 'torres-lejos':[-486,-1003,-300,-930,700,60,1.7,20],
 'torres-costat':[-375,-930,-295,-950,700,78,1.7,26],
 'torres-montornes':[-375,-655,-330,-664,700,74,1.7,14],
 'torres-oviedo':[-338,-1095,-352,-1150,700,74,1.7,12],
 'torres-espadilla':[-141,-1137,-180,-1128,700,78,1.7,12],
 'torres-tarde':[-60,-985,-290,-915,1180,60,1.7,18],
 'torres-mar':[-60,-985,-290,-915,700,60,1.7,18],
 'torres-noche':[-341,-1075,-352,-1030,1290,74,1.7,14],
 'bcn-pont':calle(470381888,.12),'bcn-dalt':calle(470381888,.6,-1),'bcn-comin':calle(519123026,.3),
 'bcn-bonterra':calle(625615133,.35),'bcn-jaume':calle(625615133,.95),'bcn-lavalu':calle(866472330,.05),
 'bcn-mig':calle(866472330,.3),'bcn-vilamar':calle(866472330,.44),'bcn-baix':calle(866472330,.62),
 'bcn-voramar':calle(866472330,.9),'bcn-pedrera':calle(1499723753,.5),'bcn-est':calle(519121768,.4),
 'bcn-tarde':calle(866472330,.35,-1,2.4,1180),'bcn-noche':calle(866472330,.44,1,2.4,1290),
 'bisbe-dalt':calle(597036556,.4),'bisbe-locals':calle(24030673,.6),'bisbe-baix':calle(600436503,.4),'bisbe-noche':calle(600436503,.4,-1,2.4,1290),
 'comin-dalt':calle(71810116,.8),'comin-mig':calle(23958841,.4),'comin-baix':calle(23995945,.3),'comin-mar':calle(23995945,.8),'comin-noche':calle(23995945,.3,1,2.4,1290),
 'sirera':calle(329262086,.4),'sirera-boca':calle(329262084,.3),'bau-dalt':calle(24030582,.15),'bau-mig':calle(24030582,.4),'bau-baix':calle(24030582,.7),'bau-tarde':calle(24030582,.55,-1,2.4,1180),
 'valencia':calle(24030819,.4),'valencia-dalt':calle(329262090,.4),
 'sanchis':calle(71810113,.4),'sanchis-tarde':calle(71810113,.6,-1,2.4,1180),'vila-roig':calle(24031176,.4),'estelles':calle(24031178,.4),'radio':calle(24031212,.5),
 'holanda':calle(71810130,.4),'dinamarca':calle(24031273,.4),'suecia':calle(24031274,.4),'alger':calle(24031275,.4),'vistabella':calle(24031305,.4),
 'micalet':calle(24883597,.4),'pedrera':calle(24033835,.4),'pontazgo':calle(24883771,.4),'colombia':calle(24031081,.6),'juan-carlos':calle(24030472,.3),'vila-roig-noche':calle(24031176,.6,-1,2.4,1290)
}
const pre=(process.argv[2]??'').split(',')
console.log(JSON.stringify(vistas(Object.fromEntries(Object.entries(puntos).filter(([k])=>pre.some(q=>k.startsWith(q)))))).replace(/],/g,'],\n'))
