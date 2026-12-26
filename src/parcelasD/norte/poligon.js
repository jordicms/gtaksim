import {finca,conserva,F} from './taller.js'
// Casillas -8,2 y -9,2 · polígono de Isaac Peral, Desert y Cierva, y las
// casetas del campo. navesShops.js ya dibuja los frentes con rótulo desde las
// fotos: aquí van solo los lados y las naves que no los tenían.
const nave=(cp,tone,more={})=>finca(cp,F,{tone,trim:tone,b:'',bb:'',bp:'',a:'',ap:'',liso:true,azotea:'#b9bab4',...more})
const chapa=(l,tone,desde,h=6.4)=>({storeys:[1,h],patches:[[.5,l,desde,h-desde,tone,'chapaVertical']]})

// Nave de Fobesa. En Ricardo de la Cierva, foto del Catastro: enfoscado azul, chapa
// blanca arriba, dos ventanas con su panel, el portón y la celosía bajo el rótulo. El
// tercio norte no sale en la foto y se deja liso. El rótulo está en singulares/vista.js.
const paneles=[[.071,2,1.95,1.05,'#efeeea'],[.172,2,1.95,1.05,'#efeeea'],[.071,2,1.45,.48,'#4d4038'],[.172,2,1.45,.48,'#4d4038'],[.558,1.6,2.15,1.6,'#efeeea'],[.69,2.9,2.15,1.6,'#efeeea']]
nave(4943,'#d3d3cd',{caras:{'16876/0':{tone:'#46607d',trim:'#d9d6cc',b:'',
 extra:{storeys:[1,6.3],ground:[[.071,1.9,'galeria',3.02,3.87,'#ffffff'],[.172,1.9,'galeria',3.02,3.87,'#ffffff'],[.352,5.2,'persiana',.04,3.75,'#d3d4d0'],
   [.51,1.4,'carbon',2.15,3.75,'#6b7276'],[.615,1.4,'carbon',2.15,3.75,'#6b7276'],[.77,1.7,'carbon',2.15,3.75,'#6b7276']],patches:[[.225,13.9,4.55,1.75,'#e4e4df','chapaVertical'],[.725,16.8,4.1,2.2,'#e4e4df','chapaVertical'],...paneles]}}}})
conserva(16876,Array.from({length:24},(_,i)=>i).filter(i=>i!==17))
nave(4947,'#d6c79c');conserva(16878)
nave(4948,'#ded3b4',{zocalo:['#5d7a45',1.1],caras:{'16879/7':{b:'V1.6x1#gris S3.4#blanco'}}});conserva(16879)
nave(4949,'#5fa9d6',{vol:{16880:{a:'V1.4x1#gris',b:'G2.6#claro'}}});conserva(16881)
nave(4950,'#eceae2');conserva(16882)
nave(4951,'#c9c8c1',{vol:{16884:{a:'V1.4x.9#gris V1.4x.9#gris',ap:'V1.4x.9#gris V1.4x.9#gris'}}});conserva(16883)
nave(4952,'#c9c8c1');conserva(16885)
nave(4953,'#c78a51',{vol:{16887:{b:'P1.1#gris',a:'V1.2x.8#gris'}}});conserva(16886)
nave(4954,'#c98549');conserva(16888);conserva(16889)
nave(4936,'#5c8f8c',{trim:'#a5443a'});conserva(16861)
nave(4937,'#e3e1d8');conserva(16862)
nave(4938,'#dcdcd6',{caras:{'16863/9':{b:'S3.6#blanco V1.4x1#gris'}},vol:{16864:{a:'~V1.4x1#gris'}}});conserva(16863);conserva(16864)
// Tres naves sin rótulo: hormigón y chapa crema con remate rojo.
nave(4944,'#b9b6ad',{trim:'#a5443a',caras:{'16877/7':{b:'V1.2x1#gris S3.2#blanco V1.5x1#gris',extra:chapa(23.4,'#d9c493',3.9)}},vol:{16877:{extra:{storeys:[1,6.4]}}}})
nave(4955,'#b7ac97',{trim:'#a5443a',caras:{'16890/1':{b:'P1.1#claro S2.6#blanco V1.8x.8#gris O3.8x3.2#gris',extra:chapa(12.4,'#d9c493',4.1)}},vol:{16890:{extra:{storeys:[1,6.4]}}}})
nave(4956,'#d2a874',{trim:'#a5443a',caras:{'16892/7':{b:'V1.3x1.1#gris S2.8#blanco V1.6x1.1#gris',extra:chapa(8.1,'#dccb9f',4.4)},'16893/1':{b:'G1.8#claro',a:'V1#gris'},'16894/4':{b:'G1.6#claro',a:'V1#gris'}},vol:{16892:{extra:{storeys:[1,6.4]}}}})

// Casetas. 530: verde, doble altura y reja; 532: bombas del pozo.
finca(530,F,{tone:'#4d7f69',trim:'#416d5a',b:'P1.4#416d5a R1x1#416d5a',bp:'v.8',liso:true,azotea:'#5b8873',remate:['ático',.4]})
finca(532,F,{tone:'#3b6254',trim:'#345749',b:'P1.4#345749',bp:'v1',liso:true,azotea:'#5d7f70'})
finca(536,F,{tone:'#dcd3c0',trim:'#c8bea9',b:'S3#blanco V1.2x1#gris',bp:'v1',liso:true,azotea:'#b7a78f'})
finca(803,F,{tone:'#a18a6c',trim:'#8c775d',b:'N2 N1.2',bp:'N1.6',obra:'pelado',liso:true,azotea:'#94836c'})
finca(4935,F,{tone:'#bdb8ae',trim:'#4a3b34',b:'P1.5#gris',bb:'',liso:true,franja:'#4a3b34',azotea:'#8f8b83'})

// 805 · Masía de piedra rojiza en medio del campo: tejado a dos aguas con el
// hastial a poniente, anexo revocado delante y porche con terraza a levante.
finca(805,F,{tone:'#ab9085',trim:'#8f6a59',pared:'#ab9085',obra:'pelado',obraPatio:'pelado',bp:'R1x2.1#carbon',ap:'',tejas:[3692],teja:'ridge',hilera:0,caida:.3,alero:.18,
 caras:{'3692/1':{a:'v.4#carbon V1x1.2#8a4a38 v.4#carbon'}},
 vol:{3691:{tone:'#c9bfae',pared:'#c9bfae',obra:undefined,obraPatio:undefined,bp:'W2.6',liso:true,azotea:'#b9b3a6'},
  3693:{tone:'#ddd2ba',pared:'#ddd2ba',obra:undefined,obraPatio:undefined,bp:'v.5',liso:true,azotea:'#b9a98c'}}})
