// Individual exterior elevations, CP 1274–1277. La Corte sees small
// ancillary buildings. The principal garden fronts look at the sea.
const white='#fbfaf3',ivory='#fff4e2',grey='#706e6b',cedar='#84614b',blue='#667787'
const slate='#463f3e',dark='#363639',blind='#ddd7c9'
const wall={tone:white,trim:white,ground:[],plain:true}
const low={...wall,tone:ivory,storeys:[1,3.027],align:[-151.4,-151],roofTone:'#c1987b'}
const villa={...wall,align:[-54.1,-148.4],roofTone:'#ad7454',storeys:[1,3.157]}
const court={...wall,align:[-159.1,-123.1],roofTone:'#e3ddd2'}
const ribbon=(w,y,c=white,d=.15)=>[.5,w,y,.141,d,c]
const lowWing={...wall,roofTone:'#ebdfd4',align:[-53.1,-120.6]}
const recess=(t,w,d,slots,opts)=>({t,w,d,slots,from:0,to:0,walkIn:true,guard:0,wall:0,soffit:.506,
  inside:'#b8a390',lining:'#e7dbc8',...opts})
const roll=(t,w)=>({t,w,d:.167,slots:[[.5,w-.047,.389,1.911,'persiana','#f4e9d8']],relative:true,
 wall:.381,soffit:.791,guard:1.021,kind:'barras',rail:'#676769',inside:grey,lining:'#cec2b3'})
const post=(t,h,d,c)=>[t,.094,-.264,h+.264,d,c,d-.096]
const rail=(w,d)=>[.5,w,3.647,.951,d,slate,1.139,[],[.52]]
const apron={...wall,align:[-81.9,-144.9],tone:'#efdbba'}
const door=(t,w,name='nogal')=>[t,w,name,.015,2.411]
const full=(t,w)=>[t,w,'persiana',.174,2.451,blind]

export const artola=[
 [895,3,'-154.1,-151/-154.1,-155.1/1','7w',{...low,ground:[door(.14,.882,'lacado'),[.685,1.133,'vidrio',.766,2.335,white]],
  rods:[[.685,1.177,.752,1.638,.088,slate,.123,[],[.314]]],ledges:[ribbon(4.145,2.899,cedar,.087)]}],
 [895,2,'-151.4,-151/-154.1,-151/1','7w',{...low,ground:[door(.739,.904,'carbon')],ledges:[ribbon(2.731,2.907,cedar)]}],
 [895,1,'-151.4,-147.7/-151.4,-151/1','7b',{...low,tone:'#eee0cc'}],
 [895,0,'-143.6,-147.7/-151.4,-147.7/1','7c',{...low,tone:'#e2ad86',finish:'ladrillo'}],
 [895,4,'-154.1,-155.1/-143.7,-155.2/1','7b',{...low,ledges:[ribbon(10.488,2.868,cedar)]}],
 [899,0,'-136.2,-147.7/-143.6,-147.7/1','7c',{...low,tone:'#d79b7e',finish:'ladrillo'}],
 [899,2,'-143.7,-155.2/-136.2,-155.1/1','7w',{...low,ledges:[ribbon(7.493,2.918,cedar)]}],
 [900,3,'-123.1,-142.2/-123.1,-146.1/1','7c',{...wall,tone:'#e4ddc9',storeys:[1,2.639]}],
 [896,1,'-50.5,-162.2/-50.5,-148.4/1','F1274',{...villa,
   loggias:[recess(.521,9.573,2.027,[[.222,3.024,.093,2.298,'cerrada',blind],
    [.571,3.015,.084,2.301,'galeria'],[.876,1.756,.079,2.313,'carbon']])],
   patches:[[.933,1.835,-.281,3.411,'#97664b','mamposteria']],
   ledges:[ribbon(13.972,3.028,cedar,.448),ribbon(14.019,3.131,ivory,.506),
     ...[.181,.483,.716,.854].map(t=>post(t,3.056,.127,'#f3dbb3'))]}],
 [896,2,'-50.5,-148.4/-54.1,-148.4/1','F1274',{...villa,tone:ivory,ledges:[ribbon(3.627,3.028,cedar)]}],
 [896,0,'-58.3,-162.2/-50.5,-162.2/1','F1274',{...villa,tone:'#946c5b',finish:'mamposteria'}],
 [897,0,'-61.8,-148.4/-77.9,-148.3/1','F1274',{...villa,tone:'#eee2c9',ledges:[ribbon(16.242,3.028,cedar,.41)]}],
 [897,12,'-54.2,-160.7/-54.1,-148.4/1','F1274',villa],
 [898,0,'-77.9,-148.3/-83.9,-148.3/1','F1274',villa],
 [901,3,'-52.1,-143.6/-52.1,-134.4/2','F1275',{...apron,trim:ivory,
   loggias:[recess(.498,8.243,1.526,[[.259,3.522,.13,2.314,'cerrada'],[.756,3.203,.082,2.369,'galeria']])],
   upper:[full(.231,3.164),full(.721,3.213)],rails:[[.5,9.242,1.386,'barras','#8a7353']],
   ledges:[ribbon(9.378,6.372,ivory,1.646),post(.054,6.376,1.369,ivory),post(.503,6.377,1.369,ivory),
    post(.945,6.376,1.369,ivory)],skirt:[2.78,.518,1.717,.16,.17,6.507,'#bc8660']}],
 [901,4,'-52.1,-134.4/-82,-134.6/2','7o',{...apron,tone:ivory}],
 [901,5,'-82,-134.6/-81.9,-144.9/2','7c',{...apron,tone:'#e3d5bb'}],
 [902,1,'-159.9,-122.8/-159.6,-127.9/2','7y',{...court,loggias:[recess(.336,3.212,.612,[[.777,.766,.056,2.296,'persiana']],{soffit:.228}),
    roll(.572,.798),roll(.837,.802)],ledges:[[.812,.246,1.951,.063,.078,dark]],
   sails:{points:[[.257,2.693,.1],[.917,2.656,.14],[.944,2.064,4.657,true]],fabric:[[0,1,2,'#f1deb2',.159]]}}],
 [902,0,'-159.2,-122.8/-159.9,-122.8/2','7y',court],[902,2,'-159.6,-127.9/-158.8,-127.8/2','7x',court],
 [911,1,'-159.6,-127.9/-159.4,-130.7/1','7x',{...court,storeys:[1,3.224]}],
 [911,2,'-159.4,-130.7/-147.9,-130/1','7x',{...court,tone:'#e8e4da'}],
 [912,2,'-158.8,-127.8/-158.8,-128.8/2','7x',court],[912,3,'-158.8,-128.8/-156.1,-128.6/2','7x',court],
 [912,5,'-156,-130.1/-148,-129.6/2','7x',{...court,loggias:[roll(.147,.979),roll(.449,1.032),roll(.758,1.039)]}],
 [912,0,'-146,-122.3/-159.1,-123.1/2','7y',court],[912,4,'-156.1,-128.6/-156,-130.1/2','7x',court],[912,11,'-145.2,-126.4/-136.3,-125.8/2','7c',court],
 [909,2,'-148,-129.6/-136.1,-128.9/1','7c',{...court,tone:'#e1d9cb'}],
 [910,1,'-135.7,-121.3/-146,-121.9/1','7d',{...court,tone:'#e8e2d7',storeys:[1,.327]}],
 [903,1,'-50.1,-126.5/-50.5,-120.4/1','F1276',{...lowWing,
   loggias:[recess(.486,5.742,1.516,[[.407,3.22,.321,2.153,'cerrada'],[.848,1.161,.052,2.474,'nogal']])],
   ledges:[ribbon(6.181,3.262,blue,.356),ribbon(6.151,3.411,white,.329),
    post(.082,3.371,.202,white),post(.779,3.371,.207,white)],rods:[rail(6.034,.116)]}],
 [903,2,'-50.5,-120.4/-53.1,-120.6/1','F1276',{...lowWing,ledges:[ribbon(2.674,3.262,blue)],rods:[rail(2.564,.087)]}],
 [904,4,'-52.7,-126.7/-53.1,-120.6/2','F1276',{...lowWing,upper:[[.478,5.526,'cerrada',.257,2.312,'#faf9f2']],
    flues:[[.947,1.224,1.187,.659,'#cc765c','#4f4747']],ledges:[ribbon(6.335,6.373,blue,.247)]}],
 [904,3,'-59.1,-127.1/-52.7,-126.7/2','F1276',{...lowWing,ledges:[ribbon(6.526,6.338,blue,.223)]}],
 [905,0,'-53.1,-120.6/-53.4,-115.1/1','F1276',{...lowWing,ground:[full(.494,5.047)],ledges:[ribbon(5.604,3.262,blue,.305)]}],
 [905,1,'-53.4,-115.1/-66.9,-115.9/1','F1276',lowWing],
 [914,1,'-51.9,-111.5/-52.4,-104/1','F1277',{...wall,
   loggias:[recess(.211,2.327,.259,[[.5,2.294,.033,2.694,'luna']],{soffit:.532,walkIn:false}),
    recess(.658,4.058,.293,[[.5,3.987,.051,2.674,'luna']],{soffit:.532,walkIn:false})],
   ledges:[ribbon(7.632,2.963,white,.237),ribbon(7.743,3.465,'#ece8dc',.093),
    [.66,4.694,-.088,.218,.776,'#e1d8c8'],[.66,4.821,-.263,.188,1.09,'#ddd1bd']],
   skirt:[6.728,.521,.092,.146,.146,3.616,'#b67752']}],
 [914,2,'-52.4,-104/-75.7,-105.6/1','F1277',{...wall,tone:'#ebe7d8'}],[914,0,'-75.2,-113.1/-51.9,-111.5/1','F1277',{...wall,tone:'#ded2c3'}]
]
