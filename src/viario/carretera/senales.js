import {box,tube} from '../../art.js'

// Baliza flexible verde de las narices e isletas, e hito de arista del arcén.
export function baliza(v,p){
 const [x,y,z]=v.en(p)
 v.batch.add(tube,'#2f7d54',x,y+.4,z,.1,.8,.1)
 for(const h of [.5,.68])v.batch.add(tube,'#eef0e8',x,y+h,z,.104,.09,.104)
}
export function hito(v,p,a){
 const [x,y,z]=v.en(p)
 v.batch.add(box,'#efeee6',x,y+.45,z,.13,1,.06,-a)
 v.batch.add(box,'#24292b',x,y+.76,z,.135,.2,.066,-a)
}
