import {trazado} from '../carretera/trazado.js'

// Eje de la N-340 de las gasolineras a Aquarama, tal como viene en el mapa. La Z crece hacia
// Castelló: las distancias positivas quedan a poniente.
export const ejeAquarama=trazado([[-1084.6,930.8],[-1089.6,968.8],[-1093.7,996.4],[-1138.2,1328.4],[-1148.1,1404.9],[-1154.3,1451.2],[-1159.1,1491.3],[-1166.2,1547.3],[-1183,1681.8],[-1191.1,1746.6]])
export const enZ=z=>{let a=0,b=ejeAquarama.length;for(let i=0;i<30;i++){const m=(a+b)/2;ejeAquarama.at(m)[1]<z?a=m:b=m}return a}
