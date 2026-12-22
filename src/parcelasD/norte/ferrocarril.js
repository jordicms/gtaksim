import {finca,lotes,F,E} from './taller.js'
// Casilla -5,2 · Martos, Querol y Passeig del Ferrocarril.

// 5311 · Villa Victoria: dos hileras blancas de dos plantas con porche a
// levante y patio a poniente.
{const caras={}
for(const v of lotes.get(5311)){
 if(v.levels===2&&v.area>40)caras[v.bu+'/1']={b:'H2 P1#nogal',a:'V1.3 V1.3'}
 if(v.levels===1&&v.area<8){const i=v.kinds.findIndex((k,i)=>k.c==='f'&&Math.hypot(v.ring[(i+1)%v.ring.length][0]-v.ring[i][0],v.ring[(i+1)%v.ring.length][1]-v.ring[i][1])>4);if(i>=0)caras[v.bu+'/'+i]={b:'D1.1#nogal V1.7#pardo'}}
 if(v.levels===2&&v.area<8){const i=v.kinds.findIndex((k,i)=>k.c==='q'&&Math.hypot(v.ring[(i+1)%v.ring.length][0]-v.ring[i][0],v.ring[(i+1)%v.ring.length][1]-v.ring[i][1])>4);if(i>=0)caras[v.bu+'/'+i]={a:'B2.2#pardo V1.1#pardo'}}
}
finca(5311,F,{mira:90,tone:'#f5f3ec',trim:'#e2dac8',b:'D1.1#nogal V1.7#pardo',a:'B2.2#pardo V1.1#pardo',bb:'~V1.4#pardo',aa:'~V1.3#pardo',bp:'~V1.3#pardo P1#nogal',ap:'~V1.2#pardo',v:'pardo',hierro:'negro',hoja:'persiana',teja:'ridge',caida:.17,alero:.35,hilera:90,caras,
 bajos:{teja:'lean',caida:.16,alero:.3},vol:{18802:{teja:'hip',caida:.2,alero:.5,b:'W4 V1.4#pardo',bb:'~V1.4#pardo W3'},18758:{teja:'hip',b:'W3',bb:'W3'},18778:{teja:'hip',b:'W3',bb:'W3'}}})}

// 5312 · hilera de Ferrocarril: la casa del extremo, ocre con arcos y
// balaustres; el resto sigue la misma fachada.
finca(5312,F,{tone:'#e2c596',trim:'#f3ecdc',b:'~A2.2#blanco V1.4#blanco D1.1#blanco',a:'~H1.5#blanco V1.3#blanco',bb:'~V1.4#blanco',aa:'~V1.3#blanco',bp:'~V1.3#blanco P1#blanco',ap:'~V1.2#blanco',hoja:'persiana',teja:'ridge',caida:.17,alero:.4,hilera:270,
 bajos:{b:'W5',bb:'W5',teja:undefined,remate:['balaustre',.85,1,'#f3ecdc'],liso:true,azotea:'#c98f6b'}})
