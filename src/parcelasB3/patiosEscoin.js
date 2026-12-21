import {blank,outline,pane,canopy} from './casas.js'

// The two houses at the head of the lane have the same stepped
// footprint. Only the location of their doors is inferred in the
// blurred stretch. The terrace caps, colours and roofs are distinct.
const milk='#fbfaf4',terra='#c8825f',teak='#875740',blue='#294466',wall=blank(milk)
const south=[-309,-253.4],centre=[-311.4,-269.6],north=[-310,-284]
const high=(w,d=south)=>outline(w,milk,d,[2,6.192])
const low=(w,d=south)=>outline(w,milk,d,[1,3.126])
const shade=(t,w,c=teak)=>pane(t,w,'mallorquina',.722,2.214,c)
const cap=(t,w)=>canopy(t,w,.407,5.451,terra)
const arch=(t,w,d,drop,wood=teak,slot='galeria')=>({from:0,to:0,t,w,d,walkIn:true,guard:0,wall:0,soffit:.244,arc:[drop,milk,.084,.162],
   inside:'#d6c9b9',lining:milk,slots:[[.5,w-.1,.042,2.758,slot,wood]]})
const archPair=(w,d=.433,c=teak,kind)=>[arch(.255,w,d,w*.447,c,kind),arch(.745,w,d,w*.447,c,kind)]
const curve=(h=2.67)=>[[0,1,h,.279,.213,.897]]
export const patiosEscoin=[
 [520,0,'-309,-253.4/-312.7,-253.6/2','34bt',{...high([5,2,-312.6,-255.6,4,-308.9,-254.6]),upper:[shade(.295,1.224),shade(.715,1.203)],
   ground:[shade(.46,2.371)],ledges:[cap(.291,1.501),cap(.714,1.511)]}],
 [520,1,'-312.7,-253.6/-312.6,-255.6/2','34br',{...wall,upper:[shade(.488,1.101)],ledges:[cap(.488,1.56)]}],
 [521,0,'-300.1,-253/-303.9,-253.2/1','34bu',{...low([7,3,-303.7,-256.9,6,-299.9,-257.3]),loggias:[arch(.505,3.272,1.22,1.316)],ledges:[canopy(.5,3.927,.443,2.944,terra)]}],
 [521,5,'-301.4,-257.4/-299.9,-257.3/1','34bu',{...wall,shoulders:curve()}],
 [521,6,'-299.9,-257.3/-300.1,-253/1','34bu',{...wall,ground:[shade(.574,2.092)]}],
 [522,0,'-310.6,-260.5/-310.7,-258.4/1','34br',low([4,2,-312.5,-258.5,3,-312.4,-260.6])],
 [522,2,'-312.5,-258.5/-312.4,-260.6/1','34br',{...wall,shoulders:curve(2.586)}],
 [523,0,'-303.9,-253.2/-309,-253.4/1','34bt',{...low([4,2,-308.9,-254.6,3,-303.9,-254.4]),ground:[pane(.523,3.677,'galeria',.052,2.422,teak)],ledges:[canopy(.5,5.134,.383,2.739,terra)]}],
 [524,0,'-308.9,-254.6/-308.9,-255.4/2','34bt',high([11,5,-310.6,-260.5,10,-303.9,-254.4])],
 [524,2,'-312.6,-255.6/-312.5,-258.5/2','34br',{...wall,upper:[shade(.478,1.15)],ground:[shade(.516,1.268)]}],
 [524,5,'-310.6,-260.5/-301.3,-260.1/2','34bu',{...wall,upper:[shade(.697,1.173)],flues:[[.856,1.162,1.348,.522,milk,'huecos']]}],
 [524,9,'-303.7,-256.9/-303.9,-254.4/2','34bt',{...wall,upper:[shade(.24,1.344),shade(.694,1.349)],ledges:[cap(.244,1.826),cap(.695,1.831)]}],

 [525,0,'-302.7,-268.8/-308.3,-269/2','34bq',{...high([12,6,-308.6,-272.6,11,-302.6,-270.7],centre),upper:[shade(.211,1.493,blue),shade(.772,1.476,blue)],
    loggias:archPair(2.441,1.136),solar:[[.526,.372,3,2,1.077,1.383,.074,.369]]}],
 [525,2,'-308.3,-269.5/-311.4,-269.6/2','34bq',{...wall,upper:[shade(.515,1.458,blue)],loggias:[arch(.51,2.291,.314,1.097,teak,'nogal')]}],
 [525,3,'-311.4,-269.6/-311.3,-272.6/2','34bq',{...wall,upper:[shade(.498,1.516,blue)],loggias:[arch(.48,2.178,.477,1.074)],
    ledges:[[.096,.137,.063,6.119,.197,'#deded6']],flues:[[.763,.358,1.593,.219,'#bebdc0','rejillas']]}],
 [525,7,'-308.5,-275.1/-300.5,-274.6/2','34bq',{...wall,upper:[shade(.618,1.243,blue)],solar:[[.596,.381,3,1,1.022,1.671,.151,.282]]}],
 [526,0,'-300.5,-274.6/-296.6,-274.4/1','34bq',low([6,3,-299.1,-266.8,5,-300.7,-271.1],centre)],
 [527,0,'-299.1,-266.8/-302.8,-266.9/1','34bq',{...low([7,3,-302.6,-270.7,6,-298.8,-271],centre),ground:[shade(.509,1.952,blue)]}],

 [527,1,'-302.8,-266.9/-302.7,-268.8/1','34bq',{...wall,shoulders:curve(-2.598)}],
 [528,0,'-301.8,-282.9/-307.4,-283.4/2','34bp',{...high([11,5,-307.6,-286.8,10,-301.7,-285.2],north),upper:[shade(.217,1.285),shade(.697,1.332)],loggias:[arch(.406,3.578,1.542,1.412)]}],
 [528,2,'-307.4,-283.8/-310,-284/2','34bp',{...wall,upper:[shade(.524,1.339)]}],
 [528,3,'-310,-284/-309.9,-287/2','34bp',{...wall,upper:[shade(.476,1.223)],loggias:archPair(1.184,.252,milk,'barras')}],
 [528,6,'-307.5,-289.6/-299.5,-289/2','34bp',{...wall,upper:[shade(.368,1.206)],hip:[5.798,.72,.125,0,0,undefined,2.568,'#d58d70']}],
 [529,0,'-299.5,-289/-295.8,-288.8/1','34bp',low([6,3,-298.3,-281.1,5,-299.8,-285.3],north)],
 [530,0,'-298.3,-281.1/-301.9,-281.3/1','34bp',{...low([7,3,-301.7,-285.2,6,-298.1,-285.2],north),ground:[shade(.495,1.927)]}],
 [530,1,'-301.9,-281.3/-301.8,-282.9/1','34bp',{...wall,shoulders:curve(-2.522)}]
]
