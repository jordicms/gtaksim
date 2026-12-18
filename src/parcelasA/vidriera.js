// The same Catastro block has two different halves. Short elided faces
// behind the gable stay white. Dark screens return on the pool side.
const white='#fcfbf5',pearl='#f5f2e9',iron='#66686d',stone='#efd6b1',rust='#763c2e'
const chalk={tone:white,plain:true,ground:[],roofTone:'#eaebe4',trim:white}
const frame={...chalk,frame:'#f3f1ec',surround:pearl}
const glass=(t,w,b=.13,y=2.491)=>[t,w,'carbon',b,y,'#ced4df']
const blind=(t,w,b=.863,top=2.192,c=iron)=>[t,w,'mallorquina',b,top,c]
const holes=(t,y,w=.843)=>[t,w,y,.179,'#575451','rejilla']
const head=(t,w,y,d=.518)=>[t,w,y,.133,d,'#eee9df']
const lamp=(t,y=2.578)=>[t,.213,y,.126,.126,'#5f605d']
const band=(w,h)=>[.501,w,h,.283,.358,white]
const pier=(t,d,h)=>[t,.742,-1.45,h,d,-.183,stone]
const tiled=(w,h=2.931)=>[.502,w,h,.308,.21,white,false]
const open={from:0,to:0,walkIn:true,guard:0,wall:0,inside:'#b6b1a6',lining:'#d9ddd9',soffit:.301}

export const vidriera=[
 // Torre Sant Vicent 32. The ridge ends at two unequal louvred
 // shutters. The long assembly at right is visible over the vacant lot.
 [22318,0,'-518.9,-93/-525.1,-93.4/2','5ap',{...chalk,
   ground:[blind(.697,1.365,.197,2.525)],upper:[blind(.262,1.322,1.079,2.257),blind(.789,.961,1.071,2.265)],
   ledges:[head(.516,5.231,5.593,.528)],patches:[holes(.541,6.272)],
   frontons:[[.906,11.488,6.501,1.556,.142,white,'#f1e2d5']]}],
 [22318,4,'-513.8,-92.7/-518.9,-93/2','5aq',{...chalk,ground:[glass(.748,2.443)],upper:[glass(.728,2.596,.219,2.896)],
   fins:[.486,.973,14,3.396,2.763,.165,iron,.047],ledges:[band(5.347,2.949),[.724,2.891,6.091,.337,.289,white]],
   patches:[holes(.139,6.26)],ashlar:[pier(.282,.512,9.418)],
   flues:[[.282,-.083,1.926,.772,stone,'rejillas']]}],
 [22318,3,'-513.2,-103/-513.8,-92.7/2','5aw',{...chalk,ground:[glass(.203,3.857)],upper:[glass(.204,4.163,.223,2.879)],
   fins:[.011,.388,22,3.407,2.741,.156,iron,.044],ledges:[[.194,4.231,2.951,.283,.358,white],
     [.21,4.446,6.105,.311,.313,white]]}],
 [22318,1,'-525.1,-93.4/-524.5,-103.7/2','5az',{...chalk,upper:[[.32,1.114,'vidrio',.83,2.039,white,'#e1e2e1'],blind(.616,1.092,.753,2.053)],
   shutters:[[.32,1.031,4.034,1.202,rust,.443]],ledges:[head(.677,2.449,5.317,.173)],
   ashlar:[pier(.113,.452,9.071),pier(.88,.592,8.973)],
   flues:[[.113,-.028,1.238,.712,pearl,'#bf795a'],[.88,.047,1.081,.699,stone,'rejillas']],
   hoods:[tiled(10.539,6.367)]}],
 [22318,2,'-524.5,-103.7/-513.2,-103/2','5bk',{...chalk,upper:[[.166,1.114,'vidrio',1.091,2.006,white,'#f7f5ea'],blind(.693,.894,1.071,2.019,rust)],
   hoods:[tiled(11.636,6.374),[.16,1.464,5.437,.321,.143,white,false],[.693,1.31,5.406,.277,.113,white,false]],
   patches:[holes(.312,5.775),holes(.493,5.771),holes(.614,5.776)]}],
 [22317,3,'-521.7,-89.1/-526.7,-89.4/1','5ap',{...chalk,storeys:[1,3.119],
   loggias:[{...open,t:.562,w:3.748,d:1.691,slots:[[.496,1.298,.034,2.471,'carbon']]}],
   ledges:[head(.492,5.122,3.078,.232)],ashlar:[[.736,.388,-.324,3.46,.28,-.091,stone]]}],
 [22317,1,'-519,-91.5/-521.5,-91.6/1','5aq',{...chalk,ground:[blind(.718,1.173,.094,2.358)]}],
 [22317,0,'-518.9,-93/-519,-91.5/1','5aq',chalk],[22317,2,'-521.5,-91.6/-521.7,-89.1/1','5ap',chalk],[22317,4,'-526.7,-89.4/-526.3,-95.6/1','5ao',chalk],[22317,5,'-526.3,-95.6/-530.9,-95.9/1','5az',chalk],
 [22317,6,'-530.9,-95.9/-530.5,-101.9/1','5az',{...chalk,ground:[[.318,1.257,'vidrio',.816,1.948,white,'#d6d3ce']],
   shutters:[[.318,1.248,.053,1.199,rust,.484]],
   hoods:[tiled(6.281,3.051)],machines:[[.784,2.411,.381]]}],
 [22317,7,'-530.5,-101.9/-525.9,-101.6/1','5bj',{...chalk,hoods:[tiled(4.738)]}],
 [22317,8,'-525.9,-101.6/-525.8,-103.8/1','5bj',{...chalk,hoods:[tiled(2.152)],ground:[glass(.517,1.209,.011,2.163)]}],
 [22317,9,'-525.8,-103.8/-524.5,-103.7/1','5bj',chalk],
 [22319,3,'-512.1,-92.6/-513.8,-92.7/1','5ar',{...chalk,ground:[glass(.472,1.51,.118,2.597)]}],
 [22319,2,'-511.8,-97.8/-512.1,-92.6/1','5ar',{...chalk,ground:[glass(.48,4.795,.131,2.637)],
   fins:[.031,.941,7,.108,2.693,.109,iron,.034],ledges:[band(5.253,2.949)]}],
 [22319,1,'-511.5,-102.9/-511.8,-97.8/1','5ar',{...chalk,ground:[blind(.562,1.57,.984,2.178,rust)],hoods:[tiled(5.25)]}],

 // No. 94. Single storey. The entrance is on the long side, towards
 // the avenue. Light grey reveal, black rollers and two rooftop vents.
 [22361,3,'-468.9,-84.4/-478.7,-84.9/1','5au',{...frame,storeys:[1,3.559],
   ground:[blind(.282,.878,.521,2.136),blind(.692,2.037,.531,2.139)],
   ledges:[lamp(.116,2.393),lamp(.899,2.409)],flues:[[.898,.931,.61,.452,'#bdbaa8','rejillas']]}],
 [22361,2,'-468,-100.4/-468.9,-84.4/1','5bm',{...frame,ground:[glass(.164,1.836,.292,2.239),glass(.408,1.988,.346,2.242),
    [.628,1.172,'carbon',.049,2.386],glass(.884,1.245,.694,2.22)],
   ledges:[lamp(.488),lamp(.721),head(.625,2.193,2.687,.973)],flues:[[.937,.912,.568,.443,'#b5ad9d','rejillas']]}],
 [22361,0,'-478.7,-84.9/-477.9,-100.9/1','5at',{...frame,ground:[.113,.292,.471,.648,.795,.913].map((t,j)=>blind(t,j%2?1.231:.882,.398,2.127)),
   ledges:[lamp(.193),lamp(.564),lamp(.856)]}],
 [22361,1,'-477.9,-100.9/-468,-100.4/1','5bm',{...frame,ground:[blind(.421,1.216,.849,2.224),blind(.701,.882,.782,2.217)]}]
]
