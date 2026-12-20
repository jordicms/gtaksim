// Pilar Coloma. Distancia del muro al eje del paseo. Las esquinas
// y los abanicos se apoyan en la ortofoto. Se conserva el eje que
// enlaza con las villas y, en los estrechos, al menos 3,55 m al mar.
// En la prolongación hacia Baladres se preserva el corredor de
// cámara en arena a la altura de los veleros (Z −1427,5).
const frente=[
 [-1619.8,4.64],[-1607.67,3.83],[-1607.17,6.37],[-1603.88,6.42],
 [-1603.63,7.36],[-1598.97,7.36],[-1598.51,6.34],[-1595.72,6.23],
 [-1595.19,3.78],[-1578.16,3.77],[-1563.03,3.55],[-1562.41,5.24],
 [-1532.57,5.88],[-1531.61,5.56],[-1528.47,5.56],[-1527.93,3.78],
 [-1520.66,3.71],[-1520.35,6.19],[-1519.62,6.87],[-1514.77,7.08],
 [-1514.14,6.27],[-1514.09,3.91],[-1501.67,3.86],[-1488.67,3.91],
 [-1481.25,3.98],[-1474.52,4.01],[-1474.32,7.21],[-1471.97,7.24],[-1471.56,4.08],
 [-1466.36,4.14],[-1465.27,6.68],[-1464.04,8.72],[-1462.55,10.36],
 [-1460.78,11.91],[-1458.56,12.95],[-1456.26,13.55],[-1454.17,13.73],
 [-1447.01,13.93],[-1445.18,13.79],[-1443.54,13.1],[-1441.68,11.97],
 [-1440.05,10.3],[-1438.53,7.73],[-1433.99,6.53],[-1426.91,5.91],
 [-1421.07,5.86],[-1415.97,6.17],[-1402.95,6.74],[-1402.57,6.04],
 [-1400.45,5.67],[-1398.41,4.64]
]
function lineal(datos,z){
 let [z0,d0]=datos[0]
 for(let i=1;i<datos.length;i++){
   const [z1,d1]=datos[i]
   if(z<=z1)return d0+(d1-d0)*(z-z0)/(z1-z0)
   z0=z1
   d0=d1
 }
 return d0
}
export const murete=z=>z<frente[0][0]||z>frente.at(-1)[0]?undefined:lineal(frente,z)

// Las dos pasarelas de madera no prolongan exactamente los accesos
// interiores. Solo se trasladan los tramos del muro de playa. Los de
// jardín conservan posición, longitud, orden y reparto de pilares.
const pasarelas=[
 [-1594,-1594],[-1569.13,-1580.49],[-1564.47,-1575.83],[-1548,-1548],
 [-1510,-1510],[-1497.83,-1491],[-1493.17,-1486.34],[-1474,-1474]
]
export function cotaAcceso(z){
 if(z< -1594||z> -1474)return z
 return +lineal(pasarelas,z).toFixed(7)
}
export const cortes=frente.map(([z])=>z)
const juntas=[...cortes,...pasarelas.filter(([a,b])=>a!==b).map(([,b])=>b)]
export const esquinas=points=>[...points,...juntas.filter(z=>!points.some(t=>Math.abs(t-z)<.001))].sort((a,b)=>a-b)
export function paneles(a,b){
 if(b<frente[0][0]||a>frente.at(-1)[0])return [a,b]
 a=cotaAcceso(a)
 b=cotaAcceso(b)
 return [a,...cortes.filter(z=>z>a+.001&&z<b-.001),b]
}

// Se mantiene la cadencia de la instalación existente desplazando
// solamente los dos puntos que invadirían la pasarela o un alcorque.
export const farola=z=>Math.abs(z+1490.6)<.2?-1492.62:Math.abs(z+1471.3)<.2?-1468.34:z
const elisa=-1601.3
const palmas=[[-1480.86,3.03,6.19],[-1475.82,3.02,6.96],[-1470.98,3.09,6.4],[-1465.33,4.42,6.8],[-1460.5,4.83,6.35]]
export function plazas(place,wall,at){
 // Muretes laterales. El acceso central mantiene un hueco de 2,88 m.
 for(const k of [-1,1]){
   const z=elisa+k*2.33
   wall('sea',at(z,7.36),at(elisa+k*1.72,8.1),.36)
   wall('sea',at(elisa+k*1.72,8.1),at(elisa+k*1.72,9.52),.36)
 }
 for(const [z,d] of [[-1605.49,4.81],[-1597.31,4.79],[-1517.13,5.32],[-1454.16,11.94],[-1447.95,12.09]])
   place('seat',z,d,.72,2.06)
 for(const [z,d,h] of palmas)place('palm',z,d,1.14,1.14,h)
}

// Se aprecia la escalera y la meseta en V26, no la contrahuella.
// El pequeño desnivel se resuelve desde el lado interior de la plaza,
// sin modificar la cota del paseo longitudinal ni de la finca.
const borde=[3.04,7.36,7.85,8.34,8.83]
const cotas=[.032,.326,.225,.124,.024]
export function nivel(d,z){
 if(Math.abs(z-elisa)>1.44||d<borde[0]||d>=borde.at(-1))return
 if(d<borde[1])return cotas[0]+(cotas[1]-cotas[0])*(d-borde[0])/(borde[1]-borde[0])
 return d<borde[2]?cotas[1]:d<borde[3]?cotas[2]:cotas[3]
}
export function paseo({plan,paving,height,gravel}){
 const pt=(z,d,y)=>{
   const [x]=plan.at(z,d)
   return [x,height(x,z)+y,z]
 }
 const cara=(a,b,u,v,h,k,c,layer=paving)=>layer.quad(pt(a,u,h),pt(b,u,h),pt(b,v,k),pt(a,v,k),c)
 const a=elisa-1.44,b=elisa+1.44
 for(let i=1;i<borde.length;i++){
   const h=i===1?cotas[0]:cotas[i-1],k=i===1?cotas[1]:h
   const u=borde[i-1],v=borde[i]
   cara(a,b,u,v,h,k,i>1?'#e4d7be':'#d6c6ad')
   if(i>1)cara(a,b,v,v,k,cotas[i],'#988b78')
   for(const z of [a,b])paving.quad(pt(z,u,.018),pt(z,v,.018),pt(z,v,k),pt(z,u,h),'#b2a288')
 }
 for(const [z,d] of palmas){
   const a=z-.57,b=z+.57,u=d-.57,v=d+.57
   cara(a,b,u,v,.159,.159,'#eee4c9')
   cara(a+.116,b-.116,u+.116,v-.116,.165,.165,'#78674e',gravel)
   for(const x of [u,v])cara(a,b,x,x,.03,.159,'#afa08a')
   for(const k of [a,b])paving.quad(pt(k,u,.03),pt(k,v,.03),pt(k,v,.159),pt(k,u,.159),'#b9ad98')
 }
}
