import {blank,outline,pane} from './casas.js'

// The roof ridge follows the long axis perpendicular to Amèrica.
// The gable spans the two upper rings. The third, lower ring turns
// through the short survey chords behind the rectangular balcony.
const peach='#dd967e',stone='#faf4df',trim='#cf8465',iron='#463e3a'
const wall=blank(peach),salmon=[-278,-259.9]
const full=w=>outline(w,peach,salmon,[2,6.586])
const barred=(t,w=1.046)=>pane(t,w,'persiana',.412,2.526,stone,iron)
const bands=(l=.49,w=4.003)=>[[l,w,6.188,.13,.19,trim],[l,w,6.44,.165,.357,trim]]
const side=(xs,w)=>({...wall,frame:stone,upper:xs.map(t=>barred(t,.938)),ground:xs.map(t=>barred(t,1.016)),ledges:bands(.5,w)})
const white='#fbfaf3'
export const salmonVegas=[
 // Behind the long screen and the olive tree two low volumes,
 // one of them turned at forty-five degrees in the aerial view.
 [515,0,'-284,-289/-277,-296.2/1','34bm',{...outline([4,2,-272,-291.6,3,-278.9,-284.4],'#d9b393',[-284,-289],[1,3.239]),hip:[6.798,.773,.287,0,0,undefined,3.284,'#d7ad84']}],
 [516,0,'-286.4,-294.9/-286.1,-299.6/1','34ca',{...outline([4,2,-282.1,-299.5,3,-282.4,-294.7],'#dfc198',[-286.4,-294.9],[1,2.714]),hip:[4.023,.602,.16,0,0,undefined,1.894,'#d1a479']}],

 [517,0,'-284.4,-253.5/-288.4,-253.7/2','34bw',{...full([4,2,-288,-260,3,-284,-259.7]),...side([.391],4.039)}],
 [517,1,'-288.4,-253.7/-288,-260/2','34bv',{...wall,upper:[barred(.325),barred(.808)],ledges:bands(.5,6.322)}],
 [518,0,'-281.4,-270.4/-281.2,-274.2/1','34cc',{whole:[13,3,-277.3,-271.7,9,-273.3,-269.9,12,-277.4,-270.2],domestic:true,align:salmon,storeys:[1,3.294],...blank(white),curvedTerrace:[2,11,true]}],
 [519,0,'-278,-259.9/-278.4,-253.3/2','34by',{...full([8,0,-278,-259.9,4,-288,-260,7,-277.4,-270.2]),glazedBay:[.411,4.676,2.096],upper:[barred(.411,1.6),barred(.899,1.041)],
    frame:stone,archMould:[.899,1.237,5.673,stone],pediment:[.411,1.713,5.893],
    ledges:[...bands(1.284,17.362),[1.283,17.351,6.36,.137,.258,peach]],
    patches:[[1.287,.651,7.877,.646,white,'ojo']]}],
 [519,1,'-278.4,-253.3/-284.4,-253.5/2','34bw',{...side([.064,.44,.835],6.053),continuous:true,
    ridge:[16.912,2.233,8.448,.421,trim,[.517,8.868,.397,7.147,7,4],4.023,0],trim}],
 [519,4,'-288,-260/-287.4,-270.8/2','34bv',{...wall,upper:[barred(.297),barred(.814)],ledges:bands(.502,10.971)}],
 [519,5,'-287.4,-270.8/-281.4,-270.4/2','34bz',{...wall,upper:[barred(.608)],ledges:bands(.496,6.041)}],
 [519,7,'-277.4,-270.2/-278,-259.9/2','34by',{...wall,frame:stone,upper:[barred(.355,1.448),barred(.768,1.252)],
   pediment:[.355,1.647,5.883],archMould:[.768,1.442,5.681,stone]}]
]
