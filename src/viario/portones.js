import {dist} from '../geo.js'

// Portones y cocheras de B, C y D con un coche del juego delante. Cada uno se ha
// mirado en la ortofoto del PNOA (vuelo 2024-07). Se libera el que allí no
// tiene coche, o donde los árboles o la sombra no dejan verlo. Donde se ve un
// coche aparcado de verdad, se conserva.
// La lista completa está en docs/fidelidad/viario-portones.

// Franja que se deja sin plazas, desde la hoja hasta cerca del eje de la calle:
// X, Z de la boca, rumbo hacia la calle (0 mira a +Z), fondo y luz.
const frente=(x,z,rumbo,fondo,luz)=>({p:[[0,-1],[1,-1],[1,1],[0,1]].map(([d,k])=>{
 const s=Math.sin(rumbo),c=Math.cos(rumbo)
 return [x+s*d*fondo+c*k*luz/2,z+c*d*fondo-s*k*luz/2]
})})
export const portones={
 c1:[
  frente(-325.45,-399.25,3.03,11.46,1.9), // BU 1221
  frente(-280.13,-394.7,3.09,11.22,3.0), // BU 1240
  frente(-712.29,-450.11,-0.06,5.91,3.41), // CP 1251-0
  frente(-748.84,-452.56,-0.08,5.87,3.41), // CP 1257-0
  frente(-753.4,-452.9,-0.06,5.89,3.41), // CP 1258-0
  frente(-758.2,-453.2,-0.06,5.86,3.41), // CP 1259-0
  frente(-767.8,-453.84,-0.08,5.86,3.41), // CP 1261-0
  frente(-612.46,-442.56,-0.06,5.14,3.41), // CP 1226-0
  frente(-392.34,-472.7,-1.69,6.46,3.41), // CP 1312-0
 ],
 c2:[
  frente(-531.51,-596.84,3.14,8.83,3.41), // CP 1196-0
  frente(-322.91,-544.07,3.1,6.35,4.41), // CP 1310-2
 ],
 c3:[
  frente(-1026.07,-460.7,2.22,5.43,2.6), // BU 22026
 ],
 c4:[
  frente(-159.21,-756.41,-0.05,6.76,3.61), // comin-principes-oeste
  frente(-132.36,-741.18,3.09,5.95,3.81), // comin-1402
  frente(-614.34,-765.99,3.09,8.04,4.01), // comin-1318-0
  frente(-657.99,-732.53,-1.56,8.16,4.01), // bartola-1318
  frente(-301.21,-750.58,3.09,5.94,4.01), // comin-1400-este
  frente(-239.02,-747.11,3.09,5.95,4.01), // comin-1401
  frente(-176.01,-840.26,1.45,4.67,4.01), // bau-1410-sur
 ],
 c6:[
  frente(-600.13,-1117.9,2.92,7.06,4.01), // fuster-1434
 ],
 c7:[
  frente(-398.32,-1425.97,-0.09,3.92,2.9), // vo-1555-0-7
  frente(-363.03,-1422.82,-0.09,4.84,2.9), // vo-1555-0-7
  frente(-455.66,-1417.74,0.77,4.03,2.9), // vo-1556-0-1
  frente(-512.02,-1378.94,2.92,4.26,2.9), // vo-1557-0-6
  frente(-400.81,-1359.13,3.05,4.52,2.9), // vo-1559-0-5
  frente(-435.94,-1362.36,3.05,4.5,2.9), // vo-1559-0-5
  frente(-453.51,-1363.98,3.05,4.49,2.9), // vo-1559-0-5
 ],
 c8:[
  frente(-325.77,-1506.12,-0.15,6.95,3.4), // vo-1545-1-8
 ],
 d2:[
  frente(-553.15,980.89,-0.32,8.5,2.4), // CP 5035, bajo los árboles
 ],
 d5:[
  // CP 5000: el coche del norte se ve en la ortofoto. Solo se quita el del sur.
  frente(-423.9,870.7,1.57,7,1.8),
  frente(-222.8,862.72,0,9.5,4.41), // CP 5161, bajo un árbol
 ],
 d6:[
  frente(-402.59,1101.11,-1.57,5.5,3.41), // CP 4910
  frente(-417.21,1129.14,1.57,5.5,3.41), // CP 4915
 ]
}

// Coches sueltos del casco (town.js) que se quitan.
export const despejadas=[
 // Quatre Camins y les Oliveres
 [-1128.22,-56.07],[-1150.3,-8.83],[-1153.49,4.29],[-1159.62,29.5],[-1160.96,35.03],
 // García Sangüesa: la acera norte, donde no aparca nadie, y dos huecos al sur
 [-1026.52,73.92],[-1020.66,74.26],[-1047.31,72.73],[-1062.56,77.12],[-1024.29,79.32],
 // Mestre Cubells y la Font de Sant Josep
 [-1124.17,143.3],[-1126.26,148.36],[-1137.6,178.53],[-1165.81,175.2],[-1167.49,185.5],[-1168.5,191.67],
 // Tárrega, Albéniz, Pere el Ceremoniós y la Il·lustració
 [-903.81,219.1],[-940.65,218.98],[-921.99,213.84],[-915.82,213.86],[-908.05,213.89],
 [-985.14,279.24],[-969.48,218.94],
 // Les Oliveres: el vado de los pilares rayados y la plaza azul del 45.
 [-1150.3,-8.84],[-1173.8,98.42],[-1133.74,353.63],[-1135.86,307.61],
 // Santa Àgueda
 [-1000.75,-429.14],[-1011.55,-444.65],[-1022.35,-460.16],[-1029.55,-470.5],
 // Ferrandis Salvador, junto a la cebra de Astoria
 [-196.3,1598.39]
]

// Filas reales donde el coche solo se corre dentro de su hueco: [de, a].
export const corridas=[
 [[-1036.9,153.28],[-1040.39,153.09]],[[-1044.49,147.69],[-1045.89,147.61]],
 [[-1062.95,146.67],[-1057.76,146.96]],[[-1165.67,140.97],[-1167.17,140.88]],
 [[-1019.55,154.25],[-1018.35,154.32]],[[-1135.31,165.85],[-1135.9,169.1]],
 [[-1082.88,150.73],[-1083.98,150.67]],[[-970.93,213.74],[-969.35,213.75]],[[-964.9,213.75],[-964.4,213.75]],[[-947.03,218.97],[-951.93,218.96]],
 // Ferrandis Salvador, al sur del portón
 [[-210.28,1728.57],[-210.58,1731.35]]
]
// El coche conserva su orden en la serie y, con él, su modelo y su pintura.
export function corre(pares,obstacles,parked){
 for(const [de,a] of pares){
   const v=parked.find(t=>dist(t.p,de)<.03)
   if(!v)continue
   const [x,z]=[0,1].map(k=>a[k]-v.p[k])
   const o=obstacles.find(o=>o.parked&&dist([0,1].map(k=>o.p.reduce((t,q)=>t+q[k],0)/o.p.length),v.p)<.03)
   o.p=o.p.map(q=>[q[0]+x,q[1]+z])
   v.p=[v.p[0]+x,v.p[1]+z]
 }
}
