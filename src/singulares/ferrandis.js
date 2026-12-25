// Vallas de Ferrandis Salvador que seguían con el tipo repetido de src/terrers.js. Tramos
// por lado (−1 tierra, 1 mar) y Z, con lo que se ve en la foto de fachada del Catastro de
// cada finca. Las que no salen en ninguna foto conservan el dibujo general.
// {base:[alto, color], pilar:[cada cuántos metros, color], tapa, reja:[tipo, color, alto total], seto:alto}
const blanco='#fbf8ef',ladrillo='#b9825c',oscuro='#3b4145',piedra='#b7a88c'
const listones={base:[.95,ladrillo],pilar:[2.72,ladrillo,1.75],reja:['lamas',blanco,1.72]}
export const tramos=[
 [-1,1295,1307,{base:[.75,piedra],tapa:'#d9cfb8',reja:['celosia','#ece2c8',1.6]}],              // 4885
 [-1,1319,1337,{base:[1.1,'#d5c08c'],pilar:[2.72,'#d5c08c',1.9],reja:['chapa','#9a7f62',1.75]}], // 4861
 [-1,1387,1405,{base:[.1,'#c9c2b2'],reja:['malla','#8a6a55',1.4]}],                              // 4853, solar
 [-1,1868,1873,{base:[.12,'#d9d5ca'],reja:['postes','#f0ede2',.75]}],                            // 4647
 [-1,2140,2216,{base:[.15,blanco],reja:['estacas',blanco,1],seto:1.45}],                         // 4487
 [-1,2273,2281,{base:[.85,'#f4f1e8'],tapa:blanco,reja:['barras',oscuro,1.9]}],                    // 4353
 [-1,2281,2333,listones],                                                                         // 4354
 [-1,2363,2368,{base:[.35,blanco],reja:['barras',blanco,1.35]}],                                  // 4355
 [-1,2371,2403,{base:[.12,'#6c6f70'],reja:['barras',oscuro,1.95]}],                               // 4356
 [-1,2426,2463,{base:[.5,'#cdb894'],pilar:[5.44,'#cdb894',1.3],reja:['balaustre','#cdb894',1.2]}], // 4303
 [-1,2480,2488,{base:[.12,'#6c6f70'],reja:['barras',oscuro,1.9]}],                                // 4306
 [-1,2513,2531,{base:[1.05,'#d8c27f'],pilar:[5.44,'#d8c27f',1.85],reja:['lamas',blanco,1.8]}],    // 4308
 [-1,2567,2596,{...listones,base:[1,'#b0693f'],pilar:[2.72,'#b0693f',1.8],reja:['lamas',blanco,1.75]}], // 4310
 [-1,2608,2639,{base:[.65,'#a8644a'],pilar:[2.72,'#a8644a',1.35],reja:['celosia','#e6d8b4',1.05],seto:1.5}], // 4245
 [-1,2639,2651,{base:[.95,'#ddcf9c'],reja:['barras','#4a4f52',1.35],seto:1.2}],                   // 4246
 [-1,2779,2787,{base:[.35,blanco],reja:['barras',blanco,1.3]}],                                   // 4238
 [1,1392,1413,{base:[.95,'#d9d3c4'],reja:['lamas','#84868a',1.7]}],                               // 4881
 [1,1792,1810,{base:[.95,piedra],tapa:'#cbbfa6',reja:['chapa','#34383b',2]}],                     // 4666
 [1,1819,1859,{base:[1,'#d5c9b3'],reja:['barras','#5c4438',1.55],seto:1.7}]                       // 4664 y 4663
]
export const vallaVista=(lado,z)=>tramos.find(([k,a,b])=>k===lado&&z>=a&&z<b)?.[3]

// Un módulo de valla entre las cotas a y b. `b` coloca una caja: color, z, d, y, ancho, alto, largo.
export function dibujaValla(caja,plants,place,{a,b,d,side},st,largo){
 const z=(a+b)/2,[h,color]=st.base,n=Math.round(a/2.72)
 caja(color,z,d,h/2-.12,.24,h+.24,largo)
 if(st.tapa)caja(st.tapa,z,d,h+.03,.31,.07,largo)
 if(st.pilar&&n%Math.round(st.pilar[0]/2.72)===0){
   caja(st.pilar[1],a,d,st.pilar[2]/2,.34,st.pilar[2],.34)
   caja('#e6dfd0',a,d,st.pilar[2]+.03,.4,.07,.4)
 }
 const [tipo,c,alto]=st.reja,m=(h+alto)/2,l=alto-h,reparte=(k,f)=>{for(let i=0;i<k;i++)f(a+(i+.5)*(b-a)/k,i)}
 if(tipo==='lamas'){const k=Math.round(l/.15);for(let i=0;i<k;i++)caja(c,z,d,h+(i+.55)*l/k,.05,.11,largo)}
 else if(tipo==='chapa')caja(c,z,d,m,.05,l,largo)
 else if(tipo==='celosia'){
   for(const y of [h+.05,m,alto-.05])caja(c,z,d,y,.11,.08,largo)
   reparte(10,q=>caja(c,q,d,m,.11,l,.09))
 }else if(tipo==='balaustre'){
   caja(c,z,d,alto-.05,.26,.12,largo)
   reparte(9,q=>caja(c,q,d,m-.05,.13,l-.1,.13))
 }else if(tipo==='postes'){
   caja(c,a,d,alto/2,.2,alto,.24)
   caja(c,z,d,alto-.14,.09,.14,largo)
 }else if(tipo==='malla'){
   caja(c,a,d,alto/2,.07,alto,.07)
   for(let i=0;i<4;i++)caja(c,z,d,h+(i+.5)*l/4,.018,.018,largo)
   reparte(8,q=>caja(c,q,d,m,.018,l,.018))
 }else{
   const ancho=tipo==='estacas'?.12:.035
   for(const y of [h+.12,alto-.12])caja(c,z,d,y,.05,.05,largo)
   reparte(tipo==='estacas'?12:16,q=>caja(c,q,d+(tipo==='estacas'?.04:0),m,.035,l,ancho))
 }
 if(st.seto)place(plants.Seto,'#7f9658',z,d+side*.62,st.seto*.52,1.05,st.seto*1.05,largo*.95)
}
