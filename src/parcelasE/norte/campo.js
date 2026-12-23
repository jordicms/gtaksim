import {finca} from './taller.js'
// Casilla -6,7 · las pocas construcciones entre campos, a los dos lados de
// Gimeno Tomás.
const F='Catastro, foto de la finca, y ortofoto PNOA'
const varios=(ids,o)=>Object.fromEntries(ids.map(i=>[i,o]))
// Terraza de copas: muros blancos bajo carpas claras
const carpa={tone:'#f3f2ee',trim:'#e5e3dc',b:'~N4#5f6163',bp:'~N3.6#5f6163 _1.6 P1#blanco',azotea:'#e9e4d6',liso:false}
finca(4552,F,carpa)
finca(4599,F,carpa)
finca(4553,F,{tone:'#ede6df',trim:'#d9d0c5',b:'~v.5x.9',bp:'v.5x.9 v.5x.9 N3#4b403a P1.1#pardo',teja:'ridge',caida:.15,alero:.35,barro:'#ceaa94',salta:[15220],
 vol:{15216:{tone:'#e6cdc6'},15217:{tone:'#efece4',bp:'~V1.2x1#blanco N3#4b403a',teja:'lean',caida:.12},15218:{bp:'P1#gris v.6',teja:undefined,azotea:'#e2e0da'},
  15219:{tone:'#f1f1ee',trim:'#d9dad7',bp:'~N4#75797b',teja:undefined,azotea:'#eef0ef'}}})
finca(4600,F,{tone:'#f2f0ea',trim:'#dfdacd',b:'P1#gris v.6',bp:'P1#gris',teja:'ridge',caida:.2,alero:.4,barro:'#ceb8a3'})
