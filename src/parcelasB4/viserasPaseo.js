import {blank,pane} from '../parcelasB3/casas.js'
import {house,shade} from './casas.js'
import {frame,post} from './marquesinas.js'

const white='#fbfaf8',ink='#45464b',glass='#b5c3cf',pin=[-542.3,166.2],inner={continuation:true}
const light=(x,w,y=.108,h=2.527)=>pane(x,w,'carbon',y,h,glass)
const entry=(x,w)=>pane(x,w,'portal',.153,2.294,'#8e8477')

// The 2024 cadastral view shows a narrow upper wing, a white downpipe
// and two open steel grids. Keep the 2022 construction fence out.
const streetH={trim:ink,upper:[light(.168,1.14,.525,2.339)],ground:[light(.266,1.918)],
 ledges:[[.489,.143,-.451,7.089,.143,white]]}
const gardenH={...blank(white),trim:ink,
 ground:[light(.279,3.994),light(.807,2.681)],
 upper:[light(.235,2.923,.557,2.496),light(.798,2.87,.557,2.496)],
 awningFrames:[[.541,7.942,2.781,2.272,6],[.781,4.099,5.795,1.582,4]]}
const bay=frame({
 feet:[post(.123,.127,.096,2.559,ink),post(2.907,.127,.096,2.559,ink),[0,2.987,5.395,5.59,2.559,white]],
 plates:[[0,3.082,0,5.609,2.559,2.772,white]]
})

export const viserasPaseo=[
 [20432,2,'-549.3,174.3/-546.2,174.3/1','F5705',house([4,0,-546.2,179.9],white,[1,2.77],pin,bay)],
 [20433,4,'-546.2,166.2/-542.3,166.2/2','F5705',house([9,7,-542.2,174.3,1,-546.2,179.9],white,[2,6.617],pin,streetH)],
 [20433,1,'-546.2,179.9/-546.2,174.3/2','F5705',{...blank(white),partyTop:2.77}],
 [20433,3,'-546.2,170.8/-546.2,166.2/2','F5705',{...blank(white),ground:[entry(.513,.99)]}],
 [20433,5,'-542.3,166.2/-542.2,166.2/2','F5705',{...blank(white)}],
 [20433,6,'-542.2,166.2/-542.2,174.3/2','F5705',gardenH],
 [20433,7,'-542.2,174.3/-539.4,174.3/2','F5705',{...blank(white),upper:[light(.489,1.936,.32,2.6)],ground:[light(.481,1.981)]}],
 [20433,8,'-539.4,174.3/-539.5,179.9/2','F5705',{...blank(white),partyTop:3.119}],
 [20434,3,'-538.8,174.3/-537,174.3/1','F5705',house([8,7,-536.2,174.7],white,[1,3.119],pin,{ground:[light(.5,1.668)]})],
 [20434,1,'-539.5,179.9/-539.4,174.3/1','F5705',inner],
 [20434,7,'-536.2,174.7/-536.2,179.9/1','F5705',inner],
 [20435,4,'-535.5,174.4/-533.2,174.4/1','F5705',house([6,1,-536.2,179.9],white,[1,2.919],pin,{ground:[shade(.482,1.499)]})],
 [20435,1,'-536.2,179.9/-536.2,174.7/1','F5705',inner]
]
