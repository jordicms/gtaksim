// Old station complex. Opposite faces have different rhythms even
// though each is divided into five bays. No new interior or road props.
const honey='#d99a54',ivory='#fffef6',frame='#de9c54',iron='#363337'
const base={tone:ivory,trim:honey,surround:frame,ground:[],dado:[honey,.468],eave:.347}
const door=(t,w=1.44)=>[t,w,'galon',.046,3.519,'#9b9481',iron]
const vase=(t,w=1.266)=>[t,w,'carbon',.947,3.493,'#f3dbb7','barras']
const side={...base,plain:true}
const cottage={...base,ground:[],piers:[.043,.51,.952],dado:[honey,.481],plain:false,eave:.384}
export const via=[
 [20477,7,'-844.5,-113.9/-846,-133/1','3ed',{...base,storeys:[1,4.818],station:'plaza',
   ground:[vase(.111),vase(.311),[.501,1.495,'carbon',.036,3.537],vase(.703),vase(.899)],
   hip:[10.706,1.615,.511],ledges:[[.5,19.118,4.338,.124,.456,honey]],pipes:[.034,.962]}],
 [20477,3,'-835,-130.9/-833.8,-116.7/1','3ee',{...base,station:'anden',
   ground:[vase(.092,1.016),door(.289,1.183),door(.502,1.318),door(.717,1.236),vase(.908,1.131)]}],
 [20477,8,'-846,-133/-839,-133.5/1','3ef',{...base,ground:[vase(.381)],piers:[.965]}],
 [20477,0,'-839,-133.5/-832.8,-134/1','3ef',{...base,ground:[vase(.518)],sign:[.463,3.625,2.135,.51,'anden'],piers:[.043]}],
 [20477,1,'-832.8,-134/-832.5,-131.1/1','3eh',{...side}],[20477,2,'-832.5,-131.1/-835,-130.9/1','3eh',side],
 [20477,4,'-833.8,-116.7/-842.7,-116/1','3eg',{...side,piers:[.038,.929]}],
 [20477,5,'-842.7,-116/-842.6,-114/1','3ep',side],[20477,6,'-842.6,-114/-844.5,-113.9/1','3ep',side],
 [20479,3,'-838.7,-141.1/-839.2,-146.7/1','3ef',{...cottage,station:'tiles',ground:[[.708,.914,'cerrada',1.131,2.514]],piers:[.078,.508,.937]}],
 [20479,2,'-835.1,-141.4/-838.7,-141.1/1','3eh',{...cottage,station:'tiles',pitch:[.847,5.632,.481,'#efe5d7'],
   ground:[[.256,1.172,'galon',1.826,2.173,ivory],[.746,1.062,'galon',.049,2.243,'#545555']]}],
 [20479,1,'-835.5,-147/-835.1,-141.4/1','3eh',{...cottage,station:'tiles'}],
 [20479,0,'-839.2,-146.7/-835.5,-147/1','3ef',cottage],
 [20480,1,'-832.4,-102.8/-831.8,-98.1/1','3eg',{...cottage,pitch:[.875,4.055,.515,'#fff5dc'],piers:[.067,.249,.747,.951],
   ledges:[[.499,4.213,2.974,.133,.067,honey],[.497,2.18,2.363,.062,.047,honey]]}],
 [20480,2,'-831.8,-98.1/-836,-97.9/1','3ep',cottage],[20480,3,'-836,-97.9/-836.4,-102.3/1','3ep',cottage],[20480,0,'-836.4,-102.3/-832.4,-102.8/1','3eg',cottage]
]
