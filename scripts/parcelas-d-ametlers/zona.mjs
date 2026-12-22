// Ámbito de D · Ametlers y Cervantes para scripts/parcelas-c/plano.mjs y
// lindes.mjs. Las fincas que cruzan Z 720 o Z 900 son de quien tenga más suelo.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-d-ametlers/zona.mjs
const fincas=[5268,5269,5443,5444,5445, 5104,5157,5158,5159,5160,5161,5162,5164,5165,5166,5277,
 4995,5000,5002,5025,5027,5028,5059,5060,5108,5163,5167,5168,5169,5170,5171,5172,5179,5181,5182,
 5011,5012,5013,5015,5016,5019,5020,5021,5022,5023,5024,5026,5039,5041,5042,5050,5051,5053,5054,5055,5056,5057,5058,5061,5062,5063,5064,5065,5066,
 4923,5018]
export default {
 nombre:'D · Ametlers y Cervantes',carpeta:'parcelasD/ametlers',sufijo:'DAmetlers',
 caja:[-1000,60,600,1000],
 // Casi todo son casas y bloques exentos: se ven por los cuatro lados.
 // La bolera y la inmobiliaria de Jaume I ya tienen sus frentes a mano.
 vistas:fincas.filter(cp=>![4923,5108].includes(cp)),
 fincas
}
