// The paired brick towers seen from both streets. The near one steps
// around the tennis court. The white risers come to the front of the
// blind stair strips. The uppermost level is confined to the two cores.
const white='#fbfaf3',salmon='#f1b6a2',ivory='#ffefd0',steel='#9b8978'
const a=[-416.2,-5.4],b=[-377.8,-2.8]
const lines=w=>Array.from({length:10},(_,i)=>{
 const h=i*3.136+3.136
 return [[.5,w,h-.071,.417,i?ivory:white],[.5,w,h+.591,.13,ivory]]
}).flat()
const section=(align,width)=>({align,tone:salmon,trim:ivory,frame:'#dcaa90',finish:'ladrillo',roofTone:'#c78975',
 ground:[],plain:true,patches:lines(width),ledges:[[.5,width,3.027,.255,.147,white],[.5,width,34.062,.137,.092,ivory]]})
const split=(x,lo=3.276,w=1.348)=>[x,w,lo,31.064,.132,-.03,white,'lamas']
const glazed=(x,w,k,s=.976,h=2.374)=>[x,w,k==='g'?'vidrio':k==='b'?'media':'cerrada',s,h,k==='s'?'#d5a589':white]
const pilaster=(t,width=.732)=>[t,width,.141,34.36,.097,ivory]
const landing=(t,w,d=1.677)=>({t,w,d,from:0,to:0,walkIn:true,guard:0,wall:0,soffit:.237,
  slots:[],lining:'#f8eaca',inside:'#cbae8a'})
const main=(p,w,order)=>({...section(p,w),
 loggias:[landing(.267,w*.44,2.1),landing(.752,w*.431,1.966)],
 ledges:[pilaster(.029,.69),[.5,w,3.039,.26,.183,white],[.5,w,34.198,.219,.12,ivory]],
 rows:order.map(set=>[.123,.322,.678,.875].map((x,i)=>glazed(x,1.263,set[i]))),
 ashlar:[split(.501,3.276,1.127)]})
const core=(align,w)=>({...section(align,w),upper:[[.56,1.313,'carbon',.449,1.061]],
 tone:'#dfab92',ledges:[[.5,w,3.027,.236,.153,white]]})
const short=(align,w,n)=>({...section(align,w),rows:n.split('').map(k=>[glazed(.196,1.263,k),glazed(.653,1.701,'g',.481,1.112)]),
 ledges:[pilaster(.918,.827),[.5,w,3.033,.237,.148,white]],
 loggias:[landing(.464,w*.746,1.819)]})
const end=(align,w)=>({...section(align,w),rows:'ggbscbggcg'.split('').map(k=>[glazed(.636,.69,k,1.133,2.104)]),
 ledges:[pilaster(.935,.601),[.5,w,3.026,.241,.15,white]],
 loggias:[landing(.5,w-.63,1.416)]})
const flank=(align,w,exposed)=>({...section(align,w),upper:[glazed(.244,1.281,'b')],ashlar:[split(.807,3.261,1.11)],
 ...(exposed?{loggias:[landing(.493,w-.642,1.711)]}:{}),
 ledges:[[.5,w,3.034,.254,.133,white]]})
const returnBay=(align,w)=>({...section(align,w),tone:'#efb499',
 loggias:[landing(.452,w*.795,1.581),{t:.221,w:2.144,d:.936,from:2,to:10,
    guard:1.04,wall:.21,kind:'baranda',rail:steel,lining:'#e3ae92',inside:'#996f61',blind:'vidrio'}],
 strips:[[.929,.817,ivory]],patches:[...lines(w),...[2,4,5,7,9,10].map(n=>[.221,2.143,n*3.136+.52,2.336,'#e3d6c6','galeria'])]})
const sheet={tone:'#746e66',trim:'#746e66',ground:[],plain:true,porticoSide:true}
export const dobles=[
 [68,0,'-426.6,-6.4/-416.9,-12.7/1','5eg',{...sheet,shelter:{points:[0,3,2,1],n:3,tilt:.527,top:2.427,colour:'#4e5053'}}],
 [68,1,'-416.9,-12.7/-414.6,-9.1/1','5eg',sheet],[68,2,'-414.6,-9.1/-424.3,-2.8/1','5eg',sheet],[68,3,'-424.3,-2.8/-426.6,-6.4/1','5eg',sheet],
 [67,1,'-416.8,-6.3/-406.7,-12.9/11','5ed',main(a,12.063,['gcgg','bgsc','cbgc','gcgb','cgcg','bgsb','ggbc','cgcc','bbgc','ggbg'])],
 [64,5,'-417.9,-4.2/-416.2,-5.4/12','5ef',core(a,2.074)],[67,0,'-416.2,-5.4/-416.8,-6.3/11','5ev',section(a,1.081)],
 [67,18,'-422.8,-0.9/-417.9,-4.2/11','5ef',short(a,5.907,'cgbgssgcbg')],
 [65,6,'-424.6,0.3/-422.8,-0.9/12','5ev',{...core(a,2.155),upper:[],ledges:[pilaster(.44,1.32)]}],
 [65,5,'-423.5,2/-424.6,0.3/12','5ev',{...section(a,2.014),upper:[glazed(.51,.682,'g',1.142,1.928)]}],
 [67,12,'-426.7,4.1/-423.5,2/11','5ev',flank(a,3.821,true)],[67,11,'-427,5.4/-426.7,4.1/11','5ev',section(a,1.329)],
 [67,10,'-425,8.2/-427,5.4/11','5ev',end(a,3.431)],[67,9,'-426.2,9/-425,8.2/11','5ev',section(a,1.426)],
 // Complete only the return to the first balcony visible from the west.
 [67,8,'-423.1,13.7/-426.2,9/11','5ev',{...section(a,5.632),strips:[[.094,1.017,ivory]],
    patches:[...lines(5.632),...[1,3,5,7,9,10].map(n=>[.837,1.783,n*3.136+.228,2.733,'#86827d','galeria'])],
    rails:[[.833,1.805,.093,'barras','#77655a',1,10]],upper:[[.826,1.786,'carbon',.237,2.718]]}],
 [67,2,'-406.7,-12.9/-403.6,-8.2/11','5dz',returnBay(a,5.623)],[67,3,'-403.6,-8.2/-406.4,-6.3/11','5ej',section(a,3.376)],
 [67,4,'-406.4,-6.3/-402.6,-0.7/11','5ej',{...section(a,6.771),upper:[[.405,1.336,'media',.93,2.29]],ledges:[pilaster(.804,1.214)]}],
 [67,5,'-402.6,-0.7/-407.4,2.4/11','5ej',section(a,5.698)],
 [66,1,'-378.5,-3.7/-369,-10.8/11','5ew',main(b,11.851,['ggcc','cggb','bcgg','ggbb','cgbc','gggg','gbgg','cbgs','gbbb','bbcg'])],
 [66,0,'-377.8,-2.8/-378.5,-3.7/11','5ew',section(b,1.133)],[62,5,'-379.7,-1.4/-377.8,-2.8/12','5ew',core(b,2.355)],
 [66,18,'-384.2,1.9/-379.7,-1.4/11','5ej',short(b,5.577,'cbcgbsgcgg')],
 [63,6,'-386,3.2/-384.2,1.9/12','5ew',{...core(b,2.213),upper:[],ledges:[pilaster(.432,1.361)]}],
 [66,2,'-369,-10.8/-365.9,-6.5/11','5ew',returnBay(b,5.296)],[66,3,'-365.9,-6.5/-368.7,-4.4/11','5ew',section(b,3.491)],
 [66,4,'-368.7,-4.4/-365.3,0.1/11','5ew',{...section(b,5.637),upper:[[.525,1.243,'cerrada',.916,2.261]],ledges:[pilaster(.873,1.284)]}],
 [66,5,'-365.3,0.1/-369.9,3.6/11','5ew',section(b,5.775)]
]
