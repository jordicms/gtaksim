import {tapiasCorte} from './tapiasCorte.js'
import {tapiasPaseo} from './tapiasPaseo.js'
import {tapiasOeste} from './tapiasOeste.js'
import {lindesNorte} from './lindes.js'
import {cut} from '../huecos.js'

export const limitesNorte=[...tapiasCorte,...tapiasPaseo,...tapiasOeste,...lindesNorte]
// Inferred garden edges on the west pavement, one short chord at a time.
const chords=(first,source,...points)=>points.slice(1).map((p,j)=>cut('b',first+j,0,points[j]+'/'+p,source))
export const cortesNorte=[
 ...chords(544,'51cf','-164.3,-217.5','-164.8,-212.5','-165.4,-207.6','-166,-202.7','-166.3,-199.8','-166.7,-197'),
 ...chords(549,'51cf','-167.1,-194.2','-167.3,-192','-167.9,-187.3','-168.4,-182.6','-169,-177.9','-169.6,-173.3','-170.1,-168.6','-170.7,-163.9'),
 ...chords(937,'51ch','-156.2,-289.3','-156.7,-285','-157.1,-280.7','-157.6,-276.4'),cut('b',940,0,'-158.2,-271/-158.9,-266.2','51ca'),cut('b',941,0,'-159.5,-261.2/-160.2,-256.3','51cb'),
 cut('b',942,0,'-160.8,-251.4/-161.5,-246.6','51cc'),cut('b',943,0,'-162,-242.5/-162.6,-238.4','51cg'),...chords(944,'51cg','-166.9,-234.3','-171.5,-234.5','-176.1,-234.8'),
 ...chords(1236,'51cd','-152.5,-315.9','-153,-311.8','-153.5,-307.7','-154,-303.6')
]
