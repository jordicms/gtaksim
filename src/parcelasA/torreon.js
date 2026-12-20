// Torre Sant Vicent 1 and the adjacent restaurant, CP 1141.
const sand='#e6caaa',white='#fff9ed',black='#302d31',green='#276c58'
const align=[-57.8,-38.9]
const wall={align,tone:sand,ground:[],plain:true,roofTone:'#c0b09e',trim:'#f9e3cb'}
const window=(t,w,name='media')=>[t,w,name,.871,2.284]
const door=(t,w,name='vidrio')=>[t,w,name,.096,2.462]
const upper=[door(.273,2.387),door(.744,2.771)]
const sliver=(n,j)=>({whole:[n],cantilever:[3.155,j],enclosed:true,continuation:true,ground:[],align})
const east={size:[6.519,11.947],depth:[1.306,1.116],colour:sand,rail:black,
 post:black,mullions:[[1,.604],[1,.99],[2,.269],[2,.501],[2,.726],[2,.993]],sill:.876,
 covers:{1:[[0,.606,'galeria']],2:[[0,.606,'galeria']],3:[[0,.606,'media']],
    4:[[0,.606,'galeria']],5:['galeria',[0,.267,'media']]},
 awning:[[2,1,.626,.981,.317,green],[3,2,.503,.712,1.211,green],[4,2,.021,.249,.613,green],
   [4,2,.281,.486,1.789,green],[4,2,.522,.719,1.661,green],[5,2,.51,.71,1.415,green],
   [5,2,.762,.986,1.936,green]]}
const west={shape:[[0,1.289],[1,1.289]],edge:sand,rail:black,sill:.881,
 cover:[{2:'galeria',3:'media',4:'galeria',5:'galeria'}]}
const back={shape:[[0,1.306],[1,1.306]],edge:sand,rail:black,
  cover:[{3:'galeria',4:'media',5:'galeria'}]}
// The faces between the round wall and the lower two volumes are
// coincident. The drum owns the shared chords and the coping.
const rotunda={centre:[-35.01,-17.381],from:3,to:5,openings:[[3.455,4.604],[6.79,7.867]],
  stone:'#a76757',trim:'#d2aa84',cornice:[[8.961,.063,.078],[9.604,.107,.099]]}
const low={...wall,tone:'#e2b190',align:[-32.5,-23.6],roofTone:'#c49778'}
const brick={...low,finish:'ladrillo',tone:'#d6a180'}
const grille=(t,w)=>[t,w,'arco',.689,2.304,'#987560']
const pier=(n,y)=>Array.from({length:n},(_,i)=>[(i+.5)/n,.115,y,.152,.562,'#9b7955'])
const pergola={...low,tone:'#c2a27d',dado:['#e4be8b',.592,'mamposteria'],storeys:[1,3.148]}
const panel=(w,n)=>({...pergola,ground:Array.from({length:n},(_,i)=>[(i+.5)/n,w/n-.111,'luna',.664,2.69]),
  surround:'#775e46',ledges:[[.5,w,2.781,.272,.169,'#7c5039'],[.5,w+.081,3.061,.138,.294,'#7f5a48']]})
const terrace={...low,tone:'#edd0ac'}
const roof={...low,tone:'#d4c09c',storeys:[1,2.297]}

export const torreon=[
 [391,0,'-65.2,-27.4/-65.2,-26.1/5','7ba',sliver(4,3)],
 [395,0,'-51.3,-38.4/-57.8,-38.9/5','7cl',sliver(4,0)],
 [397,0,'-64.1,-39.3/-68.6,-39.6/5','7cl',sliver(4,0)],
 [398,0,'-51.1,-26.4/-51.2,-25.1/5','7cm',sliver(8,3)],
 [400,0,'-52.3,-25.2/-55.9,-25.4/5','F1141',sliver(4,3)],
 [401,0,'-63.6,-31.2/-63.3,-35.3/7','7cm',{...wall,whole:[4],rest:wall}],
 [402,0,'-65.2,-27.4/-69.4,-27.7/6','7ba',{...wall,whole:[8,2,-68.6,-39.6,5,-51.3,-38.4],rest:wall,terraces:[back]}],
 [402,1,'-69.4,-27.7/-68.6,-39.6/6','7ba',{...wall,upper:[window(.208,.925,'carbon'),window(.49,.736,'media')],
   ledges:[[.813,4.518,2.858,.271,.204,'#bd8b6a']]}],
 [402,2,'-68.6,-39.6/-64.1,-39.3/6','7cl',{...wall,upper:[door(.355,2.347,'galeria'),door(.826,.873,'persiana')],terraces:[west],
   ground:[door(.39,2.671,'vitrinas')]}],
 [402,3,'-64.1,-39.3/-57.8,-38.9/6','7cl',{...wall,ground:undefined,upper:[window(.164,1.143,'persiana'),window(.515,.991,'persiana'),
   window(.831,.713,'vidrio')],pipes:[.929]}],
 [402,4,'-57.8,-38.9/-51.3,-38.4/6','7cl',{...wall,upper,ground:[door(.235,1.861,'vitrinas'),door(.701,1.751,'reja')]}],
 [402,5,'-51.3,-38.4/-52.2,-26.5/6','7cm',{...wall,cornerSlab:east,upper:[door(.142,2.221),door(.381,2.19),door(.61,2.228),door(.84,2.121)]}],
 [402,6,'-52.2,-26.5/-55.8,-26.7/6','7cm',{...wall,terraces:[back]}],
 [396,0,'-32.6,-17.2/-32.6,-17/3','7co',{...low,whole:[32,8,-35.2,-15,16,-37.4,-17.6,24,-34.8,-19.8],drum:rotunda}],
 [394,0,'-34.5,-23.8/-38.1,-24/2','7cm',{...brick,whole:[7,3,-33.1,-29.1],rest:brick}],
 [394,4,'-32.1,-29/-32.3,-25.7/2','7cm',{...brick,upper:[grille(.598,1.071)],ledges:pier(7,6.337),
  hip:[5.968,.992,.514,2.109,.087,null,2.632,'#c99465']}],
 [394,5,'-32.3,-25.7/-32.5,-23.6/2','7cn',{...brick,upper:[grille(.51,1.087)],ledges:pier(4,6.337)}],
 [393,0,'-44.5,-11.8/-44.1,-18.1/1','7cn',{...roof,whole:[25,2,-37.4,-17.6,18,-32.6,-17.2,24,-26.7,-13.6]}],
 [393,1,'-44.1,-18.1/-37.4,-17.6/1','7cn',roof],
 [393,18,'-32.6,-17.2/-31.5,-17.2/1','7cn',roof],[393,19,'-31.5,-17.2/-31.1,-23.6/1','7cn',roof],
 [393,22,'-32.3,-25.7/-25.9,-25.2/1','7bd',roof],
 [393,23,'-25.9,-25.2/-26.7,-13.6/1','7ct',{...roof,tone:'#d6ae81',finish:'ladrillo',surround:'#65462d',dado:['#c99971',.413,'rodeno'],
    patches:[[.5,11.324,.415,.56,'#77503a','liston']],
    ground:[.126,.373,.621,.87].map(t=>[t,2.493,'luna',.909,2.137,'#c7af91']),
    ledges:[[.5,11.688,2.123,.133,.295,'#e1d7bc'],[.5,11.721,2.266,.057,.322,'#9b5b40']]}],
 [393,24,'-26.7,-13.6/-44.5,-11.8/1','7cv',{...roof,tone:'#c8ae8a',surround:'#855431',dado:['#c3996b',.451,'rodeno'],
   patches:[[.86,4.963,.445,1.588,'#e6c6a2','ladrillo']],
   ground:[.766,.857,.948].map(t=>[t,1.234,'mate',.486,2.03,'#eee0d5']),
   panels:[[.176,4.274,2.218,2.611,-5.066,'mural','#ebd9b7','#c5b5a1']],
   rods:[[.322,1.08,2.221,2.419,-5.069,white,.131,[.218,.376,.528,.677,.808]]],
   ledges:[[.5,17.933,2.044,.229,.189,'#e0d9c7'],[.5,17.931,2.257,.064,.224,'#9c6045']]}],
 [399,0,'-44.1,-18.1/-45.9,-18.2/1','7cn',{...terrace,whole:[23,6,-50.3,-37.8,14,-34.8,-19.8,22,-37.4,-17.6]}],
 [399,1,'-45.9,-18.2/-45.5,-23.2/1','7bf',terrace],[399,2,'-45.5,-23.2/-49,-23.4/1','7cn',terrace],[399,3,'-49,-23.4/-48.8,-26.2/1','7bf',terrace],[399,4,'-48.8,-26.2/-51.1,-26.4/1','7bf',terrace],
 [399,5,'-51.1,-26.4/-50.3,-37.8/1','7cm',terrace],
 [399,6,'-50.3,-37.8/-36.8,-36.9/1','7bc',{...brick,skirt:[3.874,1.026,.196,.1,.049],ledges:pier(25,3.314)}],
 [399,7,'-36.8,-36.9/-36.9,-35.3/1','7bc',brick],[399,8,'-36.9,-35.3/-32.7,-35/1','7cu',{...brick,surround:'#704c39',ground:[[.514,3.519,'luna',.973,2.589,'#c2af9c']]}],
 [399,9,'-32.7,-35/-33.1,-29.1/1','7bd',{...terrace,ground:undefined}],
 [399,10,'-33.1,-29.1/-37.8,-29.4/1','7bd',brick],[399,11,'-37.8,-29.4/-38.1,-24/1','7bd',brick],[399,12,'-38.1,-24/-34.5,-23.8/1','7cn',brick],[399,13,'-34.5,-23.8/-34.8,-19.8/1','7cn',brick],
 [392,0,'-25.2,-35.5/-32.3,-36/1','F1141',{...pergola,whole:[4,3,-24.5,-45],rest:pergola}],
 [392,1,'-32.3,-36/-31.6,-45.4/1','7bc',panel(9.436,4)],
 [392,2,'-31.6,-45.4/-24.5,-45/1','7cp',panel(7.11,3)],
 [392,3,'-24.5,-45/-25.2,-35.5/1','F1141',panel(9.537,4)]
]
