import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,grill,shade,chalk} from './casas.js'

// The stairs, seen from the tennis court, meet the gallery over the
// garden. Only the two recessed arcades have solid white parapets.
// The narrow wing by the stream is one storey below the chimney.
const datum=[-694.2,141.8],plaster='#eeeada',wood='#724b39'
const brown=(t,w=1.309)=>shade(t,w,wood,.863,2.312)
const arc=(t,w,d=1.754,wall=.935)=>({
 t,w,d,wall,guard:0,lining:'#efd7af',inside:'#c6b295',relative:true,arc:[.576,chalk,.036,.191],
 slots:[[.488,Math.min(w-.296,1.343),.155,2.284,'media',wood]]
})
const court={
 ground:[grill(.339,1.549,wood),grill(.628,1.649,wood),door(.91,1.084,wood)],
 upper:[brown(.084,1.367)],
 loggias:[arc(.393,4.864,2.133),arc(.706,1.554,2.133)]
}
const steps={...blank(chalk),
 ground:[brown(.747,1.434)],upper:[brown(.721,1.111),grill(.903,1.525,wood)],
 loggias:[arc(.121,2.319,1.899,.047),arc(.326,2.329,1.899),arc(.529,2.358,1.899)]}
const gable={...blank(chalk),ground:[door(.706,2.31,wood,'galeria')],
 upper:[pane(.271,.696,'arco',.711,2.254,wood),brown(.41,1.116)],
 pitch:[1.109,13.089,.451,'#e1ac84',.072,.332]}
const kitchen={...blank(chalk),partyTop:2.592,upper:[brown(.212),brown(.484)],
 flues:[[.761,.085,1.024,.513,plaster,'huecos'],[.612,.673,.818,.336,plaster]]}
const bricks={...blank('#eee8da'),patches:[[.5,2.737,.731,1.767,'#c7c5b6','celosia']]}
export const casaPista=[
 [20408,0,'-680,160.8/-685.7,156.9/1','F5695',house([4,2,-682.5,152.2],plaster,[1,2.536],[-680,160.8],{roofTone:'#d49566'})],
 [20409,2,'-698.1,124.6/-687.6,130.7/2','F5695',house([8,6,-703.5,133.4],chalk,[2,6.36],datum,court)],
 [20409,3,'-687.6,130.7/-694.2,141.8/2','F5695',steps],
 [20409,4,'-694.2,141.8/-705,135.8/2','42cr',gable],
 [20409,7,'-704.6,132.8/-700.8,126.3/2','42cq',kitchen],
 [20409,1,'-699.7,126.9/-698.1,124.6/2','42cq',{...blank(chalk),upper:[brown(.486,1.025)]}],
 [20409,5,'-705,135.8/-703.5,133.4/2','42cr',{...blank(chalk),upper:[pane(.42,.619,'arco',.618,2.362,wood)]}],
 [20410,5,'-706.7,123/-700.8,126.3/1','F5695',house([7,1,-710.9,129.3],plaster,[1,2.638],datum,{ground:[door(.423,3.669,'#867b6c','persiana',2.227)],roofTone:'#d5d4cb'})],
 [20410,6,'-700.8,126.3/-704.6,132.8/1','42cq',{continuation:true}],
 [20410,1,'-710.9,129.3/-710.4,128.4/1','42cq',blank(plaster)],
 [20410,2,'-710.4,128.4/-708.9,126/1','42cq',bricks],
 [20410,3,'-708.9,126/-707.2,123.7/1','42cq',bricks],
 [20410,4,'-707.2,123.7/-706.7,123/1','42cq',blank(plaster)]
]
