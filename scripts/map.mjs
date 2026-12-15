import {frontages} from './plots.mjs'
import {area} from './area.mjs'
import {mainland} from '../src/strand.js'
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import {convert,dist,collides,terrain,lineX} from '../src/geo.js'
const read=p=>JSON.parse(readFileSync('data/'+p))
execFileSync('python3',['scripts/catastro.py'],{stdio:'inherit'})
const {city,tiles}=read('atlas.json')
const map=convert(city),cad=read('volumes.json')
const tower=[.2,8]
map.sites[0][1]=tower
map.sites[6][1]=[-1559,-18]
map.sites[7][1]=[-973,1120]
map.sites[9][1]=[-97,990]
map.sites[10][1]=[165,3000]
map.sites[12][1]=[-1070,-35]
map.sites.push(['Rotonda del Torreón',[-71,157]],['Paseo marítimo',[-215,1850]])
map.buildings=cad.buildings.filter(b=>!collides(b.p,...tower,0))
map.pools=cad.pools
map.refs=cad.refs
const dem=terrain(tiles)
map.grid=[]
// Sample the hinterland independently so the source PNGs need not ship with the game.
for(let z=-7050;z<=6600;z+=50){
 const row=[]
 for(let x=-9100;x<=2200;x+=50)row.push(Math.max(0,Math.round(dem(x,z)*10)))
 map.grid.push(row)
}
map.shore=mainland(map.shore.filter(([x,z])=>z>=-2100&&z<=3800))
area(map,read('region.json'))
frontages(map,read('plots.json'))
if(map.shore.length<75||map.buildings.length<10000||!map.grid.some(row=>row.some(v=>v>5000)))throw Error('Datos incompletos')
console.log(map.roads.length,'vías,',map.buildings.length,'partes,',map.shore.length,'puntos de costa')
writeFileSync('data/benicassim.json',JSON.stringify(map))
