// Piscinas que no estaban donde las enseña la ortofoto (PNOA 2024). El número es el
// de `pools` en data/benicassim.json, que no se toca: su firma guarda los solados.
import {quitadas,movidas,nuevas} from './piscinasDatos.js'
const guardado=new WeakMap()
// `aros`: los contornos que valen. `cambio`: el viejo y por cuál se cambia, o nada.
export function piscinas(map){
 const lista=map.pools||[]
 if(map.buildings?.[20861]?.p[0].join()!=='-1007.7,-242')return {aros:lista,cambio:new Map(),nuevas:[]}
 if(guardado.has(map))return guardado.get(map)
 const cambio=new Map()
 for(const i of quitadas)cambio.set(lista[i],null)
 for(const [i,dx,dz,ancho] of movidas)cambio.set(lista[i],{ancho,p:lista[i].map(([x,z])=>[Math.round((x+dx)*10)/10,Math.round((z+dz)*10)/10])})
 const aros=[...lista.flatMap(p=>cambio.has(p)?cambio.get(p)?[cambio.get(p).p]:[]:[p]),...nuevas.map(q=>q[1])]
 const r={aros,cambio,nuevas};guardado.set(map,r);return r
}
