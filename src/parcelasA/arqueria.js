// End of the block beside the white house. The front and rear wings
// have deep shaded bays. The glass only closes the lower two balconies
// to the left of the front. Ground arches are open as far as the glazing.
const off='#fff4dd',cream='#ead8b9',wood='#996544',metal='#5a4839'
const pale={tone:off,trim:off,ground:[]}
const red={tone:'#bc7658',finish:'ladrillo',ground:[],trim:'#f9e9d2'}
const low={from:0,to:0,d:2.324,walkIn:true,soffit:.522,guard:0,wall:0,inside:'#b09374',lining:'#cfae88',face:'#e6c699',arc:[.339,'#d9b186',.155]}
const terrace={from:1,d:2.473,guard:.958,kind:'madera',rail:wood,inside:'#d9c1a8',blind:'nogal',bay:2,lining:'#e3ccb1',wall:.128}
const bars=t=>[t,1.668,1.08,1.031,'media','#fff8ef',metal]
const door=t=>[t,1.128,.047,2.284,'portada']
// One small bay spans each return of the long front.
const front=[
 {...low,t:.067,w:1.671,slots:[bars(.5)]},
 {...terrace,t:.069,w:1.906,bay:1,glass:[1,2]},
 {...low,t:.314,w:4.773,slots:[bars(.377),door(.821)]},
 {...terrace,t:.317,w:5.168,glass:[1,2]},
 {...low,t:.668,w:4.936,slots:[door(.204),bars(.623)]},
 {...terrace,t:.669,w:5.291},
 {...low,t:.927,w:1.77,slots:[bars(.533)]},
 {...terrace,t:.924,w:2.048,bay:1}
]
const arches=[.127,.375,.622,.872]
const rear=arches.map(t=>({...low,t,w:2.471,d:1.552,slots:[bars(.51)]}))
export const arqueria=[
 [20467,1,'-766.2,-7.2/-764.9,8.5/4','3dl',{...pale,tone:'#f6e5c4',loggias:front,cap:['ático',0,.941,off],
   ledges:[.14,.493,.848].map(t=>[t,.289,3.257,9.864,.116,off,-.286]),
   patches:[[.5,15.731,2.945,.349,'#fadeaa','sillar']],
   strips:[[.139,.551,'#f8e3b2','sillar',0,1],[.494,.614,'#f8e3b2','sillar',0,1],[.849,.526,'#f8e3b2','sillar',0,1]],
   eave:.612}],
 [20467,0,'-771.4,-6.8/-766.2,-7.2/4','3dk',{...red,ledges:[[.322,3.039,3.209,.132,.069,off],[.322,3.039,6.389,.132,.069,off],[.322,3.039,9.597,.132,.069,off]]}],
 [20465,6,'-775.1,-8.7/-771.6,-9/4','3ec',{...red,cap:['ático',0,.841],teja:false}],
 [20465,7,'-771.6,-9/-771.4,-6.8/4','3dk',red],[20465,5,'-774.9,-6.5/-775.1,-8.7/4','3eb',red],
 [20465,2,'-785.9,8.1/-786.8,-3.4/4','3ec',{...pale,upper:[[.539,1.624,'vidrio',1.125,2.279]],pipes:[.281,.794],
   ground:[[.39,.656,'media',1.903,2.511],[.556,1.055,'portal',.041,2.176]],
   ledges:[[.488,6.243,3.171,.156,.101,'#b8ab9c']],cap:['ático',0,.779,'#e1d9ca']}],
 [20466,2,'-786.8,-3.4/-787,-5.5/4','3ec',{...pale,cap:['ático',0,.716,'#dfd5c6']}],
 [20466,3,'-787,-5.5/-774.9,-6.5/4','3eb',{...pale,loggias:[...rear,{...terrace,t:.5,w:11.752,d:1.662,bay:4}],cap:['ático',0,.67,cream]}]
]
