import {blank,pane} from '../parcelasB3/casas.js'
import {joined,house,door,iron,chalk} from './casas.js'

// The ground floor recedes all the way from Querol to Peris. Keep the
// rear courts. Only join consecutive, straight pieces of the street face.
// The six suspended BU still supply their own horizontal slabs.
const ring=[[-869.4,154.8],[-868.2,143.6],[-862,144],[-862.2,147],[-858,147.2],[-858.1,150.4],
 [-853.1,150.7],[-853,147.5],[-855.1,147.4],[-854.9,144.6],[-847.4,145.1],[-843.5,145.4],
 [-843.9,149.7],[-839.9,149.9],[-839.7,145.7],[-831.2,146.3],[-831.3,148.9],[-834.3,148.7],
 [-834.5,151.9],[-830.1,152.1],[-829.9,149],[-824.3,149.3],[-824.2,146.9],[-818,147.3],[-817.3,157.4]]
const t=u=>u/52.165,metal='#b4b1a8',beige='#d2bca0',oak='#986f57'
const roll=(u,w,c=metal,y=2.541)=>door(t(u),w,c,'persiana',y)
const vent=(u,h=2.763)=>pane(t(u),.296,'carbon',h-.193,h,'#afa399')
const west='#eeebdf',east='#eddbcb',pin=ring[0]
const shutter=(u,w,y)=>door(t(u),w,chalk,'seccional',y)
const portal=(u,w)=>pane(t(u),w,'vidrio',.06,2.638,'#696569',iron)
const grey={...blank(west),colon:'querol',trim:'#cac9c1',ground:[door(.232,2.351,metal,'persiana',2.475),
 pane(.118,.322,'carbon',2.531,2.809),pane(.54,.359,'carbon',2.529,2.808),pane(.841,.339,'carbon',2.438,2.77)]}
const sand={...blank(east),colon:'peris',trim:'#dcd2c2',ground:[door(.703,2.249,metal,'persiana',2.64)]}
const street={...blank(west),colon:'colon',trim:'#e2d5bf',ground:[
 // 41at–av. Two pedestrian portals in the whole row. The white
 // sectional leaves are shorter than the tall ribbed grey opening.
 shutter(1.783,2.164,2.093),roll(6.498,2.318),vent(3.964),vent(4.693,2.216),
 portal(11.518,1.125),roll(14.773,2.161,beige),shutter(17.632,2.151,2.113),
 door(t(22.826),2.689,'#95a2ad','chapaVertical',2.928),shutter(26.491,2.184,2.154),vent(26.556,2.884),
 // 41aw–ay. Between the two readings of the same ribbed leaf.
 door(t(30.167),2.163,oak,'chapaVertical',2.625),roll(33.538,2.291),roll(37.035,2.721,metal,2.973),
 pane(t(40.116),.958,'vidrio',2.036,3.376,'#f1e4ce',iron),
 portal(43.125,1.173),roll(48.661,2.201,metal,2.594)
]}
const whole=[51,14,-843.9,149.7,31,-817.3,157.4,48,-863.8,155.1]
const main=joined(whole,west,[4,12.571],pin,ring,{0:grey,23:sand,24:street})
// The protruding rings already have a roof and a soffit. Drop only
// the inferred vertical glazing and rails. Their openings share the
// street profile, so that a single balcony may cross two BU edges.
// Heights bring the six eaves to the surveyed roof line on this grade.
function plate(whole,h){
 return {whole,ground:[],continuation:true,storeys:[3,h]}
}
export const colonB4=[
 [19668,0,'-869.4,154.8/-868.3,144.2/4','41bb',main],
 [19662,4,'-863,156.1/-867.6,155.9/3','41az',plate([5,2,-863.8,155.1],9.5)],
 [19663,4,'-852.2,156.7/-858.7,156.4/3','41ba',plate([5,1,-858.7,155.4],9.75)],
 [19664,4,'-839.7,157.3/-843.4,157.1/3','41bb',plate([5,1,-843.4,156.1],10.33)],
 [19665,4,'-829.5,157.8/-836.8,157.4/3','41bc',plate([5,1,-836.7,156.4],10.65)],
 [19666,3,'-817.3,158.4/-824.4,158/3','41bd',plate([4,1,-824.3,157],11.28)],
 [19667,3,'-817,147.6/-816.6,152.7/3','41bg',plate([5,1,-818,147.9],11.79)],
 [19669,0,'-862.2,147/-862,144/5','F5517',house([8,5,-854.9,144.6],west,[5,14.794],pin)],
 [19670,0,'-831.3,148.9/-831.2,146.3/5','F5517',house([8,6,-824.3,149.3],east,[5,14.918],pin)],
 [19671,0,'-855.1,147.4/-853,147.5/1','F5517',house([5,3,-858.1,150.4],west,[1,3.316],pin)],
 [19672,0,'-829.9,149/-830.1,152.1/1','F5517',house([5,3,-834.3,148.7],east,[1,3.373],[-826,149])]
]
