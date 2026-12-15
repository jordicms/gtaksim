// The promenades make both long sides and the end of the Trinimar
// visible. Paint all the separate cadastral parts as one building.
const records={
 montemar:['-228.4,2124.7/6','-249.7,2110/4','-227,2118/6','-246.9,2115.7/8','-237.9,2118.4/4','-252.2,2123.1/28','-244.9,2124.6/4'],
 azulmar:['-92,2567.4/33','-85.9,2564.4/7','-96.5,2562.4/4','-97.2,2560.2/8','-89.3,2552.8/7','-77.6,2562/4','-76.8,2549.1/8','-81.1,2550.4/4'],
 lucuma:['-169.2,2348.2/49','-168,2342/14','-139,2348.5/13','-130.8,2351.9/6','-161.9,2349.3/6','-151.8,2351.5/6','-155.6,2339.6/6','-149.6,2341.1/5','-152.6,2340.4/4','-169.2,2348.2/7','-173.5,2337.8/7','-130.8,2351.9/11','-130.2,2348.9/8','-155,2350.8/5','-152.4,2339.4/9'],
 trinimar:['-1.8,2814.5/5','-3.2,2814.2/6','-12,2791.4/4','-23.4,2837.1/4','-8.2,2840.1/4','-1.5,2776.4/4','-8.2,2840.1/21','-13.9,2798/10','-13.9,2798/5','-12,2791.4/6','4.7,2799.2/4'],
 tele:['-35.7,2681.5/7','-41.9,2684.6/10','-35.2,2678.6/7'],
 autoservicio:['1.7,2734.7/13','5.5,2726.9/6'],
 florida:['-389.5,2489.7/9','-389.5,2489.7/4']
}
const paint={
 montemar:['#e8c894','#c8ae8a',1],azulmar:['#fff1c8','#d0b694',0],
 lucuma:['#f4dbc3','#d29a75',0],tele:['#f8f2dd','#c2ad92',1],
 trinimar:['#e7b572','#c99c72',1],autoservicio:['#f3e7d6','#c47551',0],
 florida:['#eee8d7','#bb6147',0]
}
const finishes=new Map()
for(const [name,signatures] of Object.entries(records)){
 const [body,roof,band]=paint[name]
 for(const key of signatures)finishes.set(key,{body,roof,band})
}
export function ribaltaFinish({p}){
 const [x,z]=p[0]
 if(x< -458||x>51||z<2041||z>2860)return
 return finishes.get(p[0]+'/'+p.length)
}
