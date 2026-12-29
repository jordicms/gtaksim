import {clamp,lineX,move} from './geo.js'

// Ferrandis Salvador entre la rotonda del Pirulí y el Carrer de l'Anguila, y la
// sección del paseo de 2025 que sigue por el Serradal. Medido en la foto aérea de
// 2026, enderezada sobre el eje del mapa; la D positiva mira al mar.
export const inicioSur=4320,finSur=4386
const eje=[[901.4,4320],[903.4,4339.4],[905.2,4356.8],[905.9,4363.2],[909.1,4393.4]]
const x=z=>z<4339.4?903.4+.1034*(z-4339.4):lineX(eje,z)
export const atSur=(z,d=0)=>{
 const a=Math.atan2(x(Math.min(4393.4,z+7))-x(z-7),Math.min(4393.4,z+7)-z+7)
 return [x(z)+Math.cos(a)*d,z-Math.sin(a)*d,a]
}
// Bordes de cada banda, de tierra a mar: [Z, D]. Acaban en los de la recta.
const banda=(...p)=>z=>lineX(p,z)
export const bordillo=banda([5.5,4320],[4.4,4330],[3.55,4340],[3.6,4386])
export const aparca=banda([5.5,4320],[4.4,4330],[3.55,4340],[3.55,4348.4],[5.6,4349.4],[5.6,4375],[6.2,4386])
export const carrilA=banda([7.9,4320],[8.7,4327],[8.8,4333],[8.2,4350],[8.1,4376],[8.3,4386])
export const carrilB=banda([10.9,4320],[12,4328],[12,4341],[11.8,4350],[12,4386])
export const paseoB=banda([22.4,4320],[16.6,4325.5],[16.2,4330],[16.2,4386])
export const cespedB=z=>16.2+4.6*clamp((z-4334)/3,0,1)
// Bocas de la Granota y l'Anguila, y el paso de peatones.
export const bocas=[[4350.5,4361.2],[4388,4400]],pasoSur=4363.2
export const enBoca=z=>bocas.some(([a,b])=>z>a&&z<b)
// Coches: [Z, D]. Los azules son plazas reservadas.
export const cochesSur=[[4340.6,-5.2],[4367,-5.2],[4372,-5.2],[4377.2,-5.2],[4382.6,-5.2],[4353,4.7],[4379.5,4.95]]
export const azules=[4353,4370]
export const contenedoresSur=[4344.4,4346.6]
export const palmerasSur=[[4342,6.6],[4346.2,6.6],[4365.6,6.9],[4376,6.9]]
export const canariasSur=[[4360,17.6]]
export const arenaSur=[[4352,26.5],[4355.5,23.5],[4356,28],[4359.5,24.2],[4359.8,28.5],[4364,23.2],[4363.5,28.2],[4368,24.5],[4368.6,28.4],[4372,27]]
export const bancosSur=[[4326,14.6],[4378.4,14.6]],columnasSur=[[4336,5.4],[4381,7.6]],farolasSur=[[4331,15.6],[4371,15.6]]
export const muroSur=[[4341,4350.2],[4361.6,4387.6]]

// La sección de la recta. El paseo se ensancha en la plaza de mosaico azul, que en
// la calle real va de Z 4495 a 4582.
export const plazaAzul=[104,186]
export const borde=t=>16.2+13.4*clamp(Math.min((t-97)/7,(193-t)/7),0,1)
// Coches de la fila del mar, a grupos de tres o cuatro y sin pisar pasos ni palmeras.
export function filaMar(fin,zebras){
 const r=[]
 for(let t=9.5,i=0;t<fin;t+=t<420?5.6:11.2,i++){
   if(i%5===3||i%7===4||zebras.some(z=>Math.abs(z-t)<5.2)||t>98&&t<112||t>176&&t<190)continue
   r.push([t,((59*i+43)%113)/113])
 }
 return r
}
function local(px,pz){
 let z=pz,d=0
 for(let i=0;i<4;i++){const [u,,a]=atSur(z);d=(px-u)*Math.cos(a)-(pz-z)*Math.sin(a);z=pz+d*Math.sin(a)}
 return [z,d]
}
export function pisoSur([px,pz]){
 const [z,d]=local(px,pz)
 if(z<inicioSur||z>finSur+6||d<-9||d>17)return 0
 if(d< -6.35)return enBoca(z)?0:.11
 if(d<bordillo(z)||d<aparca(z))return 0
 if(d<paseoB(z))return Math.abs(z-pasoSur)<2?.04:.11
 return 0
}
export function solidosSur(obstacles,parked){
 const caja=(z,d,w,l,resto)=>{
   const [u,v,a]=atSur(z,d),q=(i,j)=>[u+(w*i*Math.cos(a)+l*j*Math.sin(a))/2,v+(l*j*Math.cos(a)-w*i*Math.sin(a))/2]
   obstacles.push({p:[q(-1,-1),q(1,-1),q(1,1),q(-1,1)],...resto})
 }
 for(const [i,[z,d]] of cochesSur.entries()){
   const [u,v,a]=atSur(z,d)
   parked.push({p:[u,v],a:d>0?-a+Math.PI:-a,v:0,parked:true,seed:((37*i+11)%101)/101})
   caja(z,d,1.88,4.52,{parked:true})
 }
 for(const [a,b] of muroSur)caja((a+b)/2,-9.1,.3,b-a)
 for(const z of contenedoresSur)caja(z,-5.25,1.3,1.9)
 for(const [z,d] of [...palmerasSur,...canariasSur,...arenaSur])caja(z,d,.5,.5)
 for(const [z,d] of [...columnasSur,...farolasSur])caja(z,d,.24,.24)
 for(const [z,d] of bancosSur)caja(z,d,.6,1.8)
}
