// Vistas de la Corte, Carles Sarthou, el Clot y els Romerets, para foto.mjs:
//   node scripts/acabado/vistas-corte.mjs [prefijo] > vistas-corte.json
import {vistas} from './vistas-casco.mjs'
const puntos={
 'sarthou-local':[-790,-613,-798,-598,700,74,1.7,2.3],
 'clot-ermita':[-836,-500,-822,-512,700,74,1.7,3],
 'clot-ermita-2':[-838,-522,-822,-510,700,74,1.7,3],
 'lacorte-nord':[-200.5,104.7,-196.3,73.0,700,70],
 'lacorte-almadrava':[-184.1,-22.2,-180.1,-53.9,700,70],
 'lacorte-violant':[-165.4,-167.2,-161.3,-199.0,700,70],
 'lacorte-europa':[-150.5,-294.3,-146.6,-326.1,700,70],
 'lacorte-vegas':[-139.2,-385.0,-135.5,-416.8,700,70],
 'lacorte-torre':[-126.1,-494.0,-122.3,-525.7,700,70],
 'lacorte-pouet':[-112.6,-602.8,-108.6,-634.6,700,70],
 'lacorte-placa':[-97.6,-720.7,-101.6,-689.0,700,70],
 'lacorte-sud':[-214.4,327.6,-224.2,297.1,700,70],
 'lacorte-sud-2':[-227.7,262.1,-224.8,230.2,700,70],
 'lacorte-ferrandis':[-223.5,211.4,-218.0,180.0,700,70],
 'sarthou-barcelona':[-810.5,-611.4,-778.6,-608.5,700,70],
 'sarthou-89':[-780.5,-608.7,-748.6,-606.0,700,70],
 'sarthou-bartola':[-687.0,-603.9,-655.0,-604.3,700,70],
 'sarthou-parreta':[-579.8,-605.4,-547.8,-605.9,700,70],
 'sarthou-jaume':[-536.4,-612.1,-568.4,-611.6,700,70],
 'sarthou-baix':[-446.2,-602.8,-414.3,-601.5,700,70],
 'clot-nord':[-839.8,-473.1,-843.0,-505.0,700,70],
 'clot-girona':[-811.3,-250.3,-813.5,-282.2,700,70],
 'clot-alacant':[-817.1,-318.8,-821.8,-350.5,700,70],
 'clot-sud':[-829.5,-400.5,-834.5,-432.2,700,70],
 'romerets-peris':[-745.3,177.8,-723.9,201.2,700,70],
 'romerets-diagonal':[-675.8,244.4,-656.7,270.1,700,70],
 'romerets-rotonda':[-624.3,313.5,-608.9,341.5,700,70],
 'romerets-llarg':[-581.2,396.2,-572.5,426.9,700,70],
 'romerets-llarg-2':[-561.7,533.8,-558.7,565.6,700,70],
 'romerets-fi':[-528.6,697.9,-529.1,729.9,700,70],
 'lacorte-tarde':[-139.2,-385.0,-135.5,-416.8,1180,70],
 'lacorte-noche':[-165.4,-167.2,-161.3,-199.0,1290,70],
 'clot-noche':[-811.3,-250.3,-813.5,-282.2,1290,70],
 'romerets-tarde':[-581.2,396.2,-572.5,426.9,1180,70]
}
const pre=process.argv[2]??''
console.log(JSON.stringify(vistas(Object.fromEntries(Object.entries(puntos).filter(([k])=>k.startsWith(pre))))).replace(/],/g,'],\n'))
