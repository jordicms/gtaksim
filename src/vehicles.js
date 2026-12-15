// Half length, half width and mass in tonnes. The road test in Mohino
// always uses the stock GT, even when a different car is saved in the garage.
export const fleet=[
 {id:'gt',solo:true,name:'Levante GT',kind:'Deportivo',note:'Aceleración y velocidad en carretera.',size:[2.27,.94,1.49],
  limit:42,power:10,stop:20,turn:.18,lock:.215,yaw:1.7,grip:1,reverse:10,roof:1.35,tone:45,color:0},
 {id:'cala',name:'Cala',kind:'Compacto',note:'Radio de giro corto para las calles del centro.',size:[2.056,.88,1.14],
  limit:34,power:8.4,stop:18.5,turn:.217,lock:.243,yaw:1.85,grip:.99,reverse:9,roof:1.49,tone:60,color:1,hood:.91,nose:-1.17,eye:1.226,seat:.025},
 {id:'serra',name:'Serra',kind:'Todocamino',note:'Más tracción en tierra y en los accesos de montaña.',size:[2.326,.96,1.62],
  limit:37,power:8.9,stop:18,turn:.173,lock:.209,yaw:1.56,grip:1.12,reverse:9,roof:1.68,tone:39,color:2,hood:1.07,nose:-1.35,eye:1.402,seat:.035},
 {id:'pinar',name:'Pinar',kind:'Furgoneta',note:'Puesto elevado, batalla larga y frenada progresiva.',size:[2.446,.98,2.1],
  limit:30,power:6.4,stop:15.5,turn:.154,lock:.201,yaw:1.35,grip:1.025,reverse:7,roof:2.045,tone:33,color:3,hood:1.12,nose:-2.14,eye:1.694,seat:-1.045}
]
// The white fastback is found on Ferrocarril. Keep it independent of the
// four configurable cars and of the anonymous traffic population.
export const polestar={id:'polestar',solo:true,electric:true,name:'Polestar 2',kind:'Eléctrico',paint:'#f7f8fb',
 size:[2.303,.9295,2.01],limit:42,power:10.4,stop:19.8,turn:.169,lock:.206,yaw:1.68,grip:1.08,reverse:8.4,
 roof:1.479,tone:74,hood:.96,nose:-1.09,eye:1.228,seat:.027}
export const paints=[
 ['Mandarina','#ff6306'],['Coral','#e14938'],['Azul bruma','#477891'],['Turquesa','#18a699'],
 ['Marfil','#ffeac6'],['Grafito','#273444'],['Limón','#ffca31'],['Lavanda','#987aba']
]
// Allow full steering lock during tight low-speed manoeuvres. Fade it
// progressively above 15 km/h to preserve directional stability at speed.
export function steeringGain(car,speed){
 const k=Math.max(0,Math.min(1,(Math.abs(speed)-4.2)/3.6))
 return car.lock+(car.turn-car.lock)*k*k*(3-2*k)
}
export const byId=id=>fleet.find(car=>car.id===id)
export const trafficModel=seed=>fleet[seed<.43?1:seed<.79?2:3]
export const streetModel=v=>v.model||trafficModel(v.seed)
const trafficPaint=['#be392b','#269688','#ffba41','#fbf3d9','#334356','#4482a2','#863849','#ededeb','#52774a','#69bbbd']
const parkedPaint=['#c8d0d5','#e9e9de','#555c66','#7e8d98','#30333a','#c7473a','#f7f5eb']
export function streetColor(v){
 const palette=v.parked?parkedPaint:trafficPaint
 return v.paint||palette[Math.floor(v.seed*59)%palette.length]
}
export const profileKey='brisa-garaje-1'
export function preferences(value){
 const colors={}
 for(const v of fleet){
   const i=value?.colors?.[v.id]
   colors[v.id]=Number.isInteger(i)&&paints[i]?i:v.color
 }
 return {id:byId(value?.id)?.id||'gt',colors}
}

const fixtures=[
 ['Óptica izquierda',-.59,.55,-2.24],['Matrícula',0,.46,2.24],['Retrovisor izquierdo',-1.04,.96,-.55],
 ['Retrovisor derecho',1.04,.96,-.55],['Óptica derecha',.59,.55,-2.24]
]
for(const car of [...fleet,polestar]){
 const {hood,nose,size:[l,w]}=car
 car.fittings=fixtures.map(([name,x,y,z],i)=>{
   if(hood){
     if(i===1){z=l-.018;y=.453}
     else if(i===2||i===3){x=Math.sign(x)*(w+.081);y=hood+.14;z=nose+.24}
     else{x=Math.sign(x)*(w-.21);y=hood-.165;z=-l+.05}
   }
   return {name,x,y,z}
 })
}

// Only damage sustained by the front or a side affects the powertrain or
// steering. A dented rear plate alone must not disable the engine.
export function faults(s){
 const parts=s.panels
 if(!parts||s.lab)return {loss:0,pull:0}
 const loss=Math.max(0,((parts[0]?.depth||0)-.42)/.58)
 const side=(parts[3]?.depth||0)-(parts[2]?.depth||0)
 return {loss,pull:Math.sign(side)*Math.max(0,Math.abs(side)-.35)*.12}
}
