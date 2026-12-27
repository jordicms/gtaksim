import {villa,F,E,lados} from './taller.js'
// Casas y casetas que se ven desde un camino, al oeste y al norte (fincas del Catastro).
const liso=(b,a='')=>lados(r=>r.length>2.4?{b,a}:{b:'',a:''})
const PARDO='#5b3a2c',CREMA='#ecdcbc'

// Camí de Juvellús. Sin foto útil: el color y las cubiertas son los de la ortofoto.
villa(18,E,{tone:'#e9e0cc',azotea:'#b9b2a4',w:'V1.1',alta:'V1',v:PARDO,puerta:'s'})
// Casa crema con la cubierta tapada por una lona turquesa.
villa(372,F,{tone:'#efe6d2',trim:'#d9b48c',azotea:'#5fae9c',w:'V1.2',alta:'V1.2',v:'#3f7f7a',puerta:'n',vol:{3555:{azotea:'#c9a183'},3554:{azotea:'#d8cdbb'}}})
// Obra parada: paredes de ladrillo con los huecos abiertos.
villa(373,F,{tone:'#b08a76',trim:'#b9b4aa',azotea:'#8f867b',liso:true,lados:liso('N1.6 N1.2')})
// Masía crema con porche en la esquina y contraventanas pardas.
villa(392,F,{tone:CREMA,trim:'#e3cda4',teja:'ridge',barro:'#c08a68',w:'V1.2',alta:'V1.1',v:PARDO,p:PARDO,puerta:'e',zocalo:['#b5927c',.5],
 vol:{3560:{teja:undefined,azotea:'#a9aca6'},3561:{azotea:'#8f867b'}}})
// Caseta blanca del parque, con dibujos grabados en el revoco y sin ventanas.
villa(792,F,{tone:'#e6e4de',azotea:'#aeb0ac',liso:true,lados:liso('')})
// Carrerassa de la Parreta: caseta de cubierta roja, sin foto.
villa(952,E,{tone:'#e7dccb',azotea:'#a5564c',liso:true,w:'v.9',puerta:'o',p:'#8d9193'})
// Caseta teja con porche de chapa y puerta gris.
villa(953,F,{tone:'#b98570',trim:'#a4705c',azotea:'#c08d78',liso:true,w:'v.9',puerta:'s',p:'#b9bdbd',v:'#d6d8d6',vol:{3769:{azotea:'#c08d78',lados:lados(r=>r.length>2.4?{b:'~W3'}:{b:''})}}})
// Nave blanca junto a la vía, con dos ventanas enrejadas.
villa(1454,F,{tone:'#ece7da',azotea:'#a39a8a',liso:true,lados:lados(r=>r.length>6?{b:'v.7@.35 v.7@.75'}:{b:'P1@.5'}),v:'#3b3d3f',p:'#8d9193'})
