// The glass vestibule, the main hall and the separate utility cubicle.
// Keep the original three footprints, and both passes around the corner.
const white='#fbfaf3',grey='#cecdc8',steel='#969898',orange='#d96a31'
const align=[-417,-65],low={tone:grey,trim:grey,roofTone:'#dddcd5',ground:[],align,plain:true}
const high={...low,tone:'#eceae6',trim:white,roofTone:'#deddd4',storeys:[2,7.212]}
const seam=w=>[.5,w,3.664,.026,'#b1b1ac']
const panels=(a,b)=>Array.from({length:6},(_,j)=>[(j+1)/7,.017,-.36,4.84,'#adaca7']).concat([seam(a),[.5,a,b,.027,'#b1b1ac']])
const kiosk={...low,align:null,tone:'#f5f2eb',plain:false,eave:.121,trim:'#c7c7c4',storeys:[1,3.174]}
export const nave=[
 [71,1,'-438,-55.3/-438.1,-57.9/1','5ec',{...low,patches:[seam(2.6)]}],
 [71,2,'-438.1,-57.9/-420.6,-57/1','5er',{...low,patches:[...panels(17.516,1.617),[.182,2.445,1.386,.558,orange],
   [.29,.865,1.211,.799,'#bf8685'],[.222,.826,2.786,.364,'#7b8487','lamas']]}],
 [71,3,'-420.6,-57/-420.2,-65/1','5dz',{...low,patches:[seam(8.013)]}],
 [71,4,'-420.2,-65/-390.5,-63.5/1','5eq',{...low,lunas:true,ground:[.187,.319,.481,.649,.811,.942].map((x,i)=>[x,i===2||i===3?3.311:3.093,'luna',.315,2.524])}],
 [71,5,'-390.5,-63.5/-390.1,-52.9/1','5en',{...low,patches:[seam(10.61),[.5,10.608,2.827,.026,'#b1b1ac'],[.607,7.08,2.111,.731,'#f8f6ef']],
   ground:[[.604,4.216,'vitrinas',.483,2.772]],surround:steel,
   ledges:[[.598,4.952,2.432,.139,.29,steel]]}],
 [73,0,'-390.1,-52.9/-389.3,-26.4/2','5ex',{...high,warehouse:1,vents:[[.138,2.443],[.744,13.377]],
   patches:[[.526,1.248,.787,.612,'#b57b74']],
   loggias:[{from:0,to:0,walkIn:true,t:.201,w:5.819,d:1.817,soffit:2.689,guard:0,wall:0,slots:[[.5,5.75,-2.995,3.881,'persiana','#9f9e99']],
     inside:'#645e58',lining:'#c3c0ba'}]}],
 [73,1,'-389.3,-26.4/-437.2,-28.8/2','5ed',{...high,warehouse:2}],
 [73,2,'-437.2,-28.8/-438,-55.3/2','5es',{...high,warehouse:4,vents:[[.499,26.451]],patches:[[.291,1.196,.721,.864,'#986f6c']]}],
 [73,3,'-438,-55.3/-390.1,-52.9/2','5ea',{...high,warehouse:5,vents:[[.807,18.424]]}],
 [72,0,'-369.1,-49.4/-369.2,-53.8/1','5eo',{...kiosk,patches:[[.5,2.256,1.713,.711,steel,'lamas']]}],
 [72,1,'-369.2,-53.8/-365.3,-54/1','5ek',{...kiosk,patches:[[.5,1.408,.907,1.154,white],[.5,1.288,.921,.997,'#aaa9a1','lamas']]}],
 [72,2,'-365.3,-54/-365.2,-49.8/1','5eo',kiosk],[72,3,'-365.2,-49.8/-369.1,-49.4/1','5ek',{...kiosk,patches:[[.46,2.773,1.668,.727,'#a6a8a6','lamas']]}]
]
