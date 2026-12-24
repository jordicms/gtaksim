// Ámbito de Montemolino (X −11 y −10, Z 0…3) para scripts/parcelas-c/plano.mjs y lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-g/montemolino.mjs
// Fincas del Catastro por casilla (índices de data/plots.json). La 4718 y la 4869, en la
// esquina del Molinàs, son de B1.
export const reparto={
 '-10,0':[8,4719,4720,4721,4722,4723,4724],
 '-10,1':[540,541,4708,4710,4711,4712,4713,4729,4730,4744,4745,4746,4747,4748,4750,4765,4784,4863,4864,4865,4866,4867,4868],
 '-10,2':[538,4698,4699,4700,4701,4702,4703,4707,4731,4732,4733,4734,4736,4737,4738,4739,4740,4741,4773,4774,4775,4776],
 '-10,3':[10,46,47,527,567,4781],
 '-11,0':[4715,4716],
 '-11,1':[4714,4749,4753,4754,4756,4758,4759,4760,4761,4762,4763,4764,4766,4778,4779,4780,4782],
 '-11,2':[4706,4742,4743,4767,4768]
}
export const celdas=new Map(Object.entries(reparto).flatMap(([c,l])=>l.map(cp=>[cp,c])))
const fincas=[...celdas.keys()]
export default {nombre:'Montemolino',carpeta:'parcelasG/montemolino',sufijo:'GMontemolino',caja:[-2060,-1540,-80,800],vistas:fincas,fincas,vacios:[7,9]}
