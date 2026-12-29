import * as v from './secciones.js'

const cada=(a,b,paso)=>{if(b<=a)return [a];const n=Math.max(1,Math.round((b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row}){
 // Farolas en una sola acera, contra la tapia, como en el resto de Montornés.
 const farolas=(id,k,a=14,paso=30,fin=9)=>{const r=run(id);if(r&&r.length>a+4)row(r,k,'tapia','lamp',cada(a,r.length-fin,paso))}
 for(const [id,k,a,paso,fin]of [[v.parretaO,-1,16,28],[v.palmes,-1,14,28],[v.tajo,1],[v.pobla,-1],[v.guadianaN,1],[v.senia,-1],[v.seniaS,-1],[v.jabalon,1],
   [v.jabalonS,1,12],[v.mimosas,-1],[v.melodia,1],[v.melodiaS,-1],[v.duero,-1],[v.mino,1],[v.parretaD,-1],[v.bosc,-1],[v.albers,1,14,30,18],[v.geranis,1],
   [v.garroferes,1],[v.adelfas,-1],[v.eucaliptus,1],[v.pins,-1],[v.margallons,-1],[v.margarides,1,10],[v.esparregueraO,1],
   [v.esparreguera,-1],[v.esparregueraC,1],[v.sureres,1]])farolas(id,k,a,paso,fin)
 // Carrasca: a la derecha hasta el margen de tierra y, desde ahí, a la izquierda.
 const c=run(v.carrasca)
 if(c){row(c,1,'tapia','lamp',cada(15,312,30));row(c,-1,'tapia','lamp',cada(342,c.length-9,30))}
}
