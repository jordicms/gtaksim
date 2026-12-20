const peach='#e1a382',trim='#fff8e9',iron='#363737',cream='#f2e7d5',clay='#a95d39'
const base={tone:peach,trim:peach,align:[-1071.9,-.8],ground:[],upper:[],plain:true}
const dado=['#ada597',.829,'mamposteria']
const sash=(t,w)=>[t,w,'cerrada',1.012,2.38,'#ffffff','#edeae1']
const hood=(t,y)=>[t,2.061,y,.509,.219,clay,false]
const slat={t:.5,d:1.393,wall:.06,soffit:.186,guard:1.047,rail:trim,kind:'baranda',
 inside:'#c18971',lining:'#d19071',relative:true}
const split=(w,t=.5,flip=false)=>({...slat,w,t,slots:[
 [flip?.778:.222,.821,.096,2.184,'portal'],[flip?.337:.663,1.235,.863,1.37,'cerrada']]})
const spandrel=(w,t=.5)=>({...slat,from:0,to:0,w,t,guard:0,wall:.954,incline:[.332,peach],
 inside:'#b3816b',slots:[[.496,1.217,1.324,1.098,'media','#fff9ec',trim]]})
function rooms(width,deep,more=0){
 const span=width-.244,t=width/(2*(width+more))
 return {...base,dado,storeys:[2,6.496],
   ledges:[[.5,width+more,.827,.103,.071,clay],[t,width,3.126,.13,.06,peach],
     [t*1.953,.213,3.121,4.065,.199,peach,-1.561]],
   ground:deep?[]:[sash(.496,1.453)],hoods:deep?[]:[hood(.496,2.511)],
   loggias:deep?[spandrel(span,t),split(span,t,true)]:[split(span,t)]}
}
const chalk={tone:'#fcf6e8',trim,frame:trim,surround:trim,dado:['#aba8a0',.83,'sillar'],teja:true}
const roller={tone:'#ebc2a4',ground:[],trim:'#f1d8be',plain:true,cap:['ático',0,.273,'#e6ab8e']}
const lemon={tone:'#ecdbb1',trim:cream,frame:'#d8c8a9'}
const gold='#c59a5f'
const leaf=[.5,2.619,'carbon',.033,2.493,'#946351']
export const alcobas=[
 // The parcel returns round the stairs from A2 to B4. The recesses
 // alternate, so the end of one room must meet its neighbour's pier.
 [19145,15,'-1070.5,-8.2/-1068,-20.7/2','2ed',{...base,dado:['#ada597',1.072,'mamposteria'],
   patches:[[.5,12.747,1.088,.115,clay,'ladrillo']],ground:[[.821,1.476,'media',1.141,2.473,trim,'rombos']],
   upper:[[.821,1.465,'cerrada',.835,2.226]],hoods:[hood(.821,2.602),hood(.821,5.683)]}],
 [19145,16,'-1068,-20.7/-1064.5,-19.6/2','2dl',{...base,dado:['#ada597',1.072,'mamposteria'],patches:[[.5,3.668,1.088,.115,clay,'ladrillo']]}],
 [19145,14,'-1067.6,-7.6/-1070.5,-8.2/2','2ep',base],[19145,10,'-1071.3,-4.1/-1068.4,-3.6/2','2ep',base],
 [19151,3,'-1068.4,-3.6/-1067.6,-7.6/3','2ep',{...base,paves:[[.493,1.157,3.068,5.411]]}],
 [19145,9,'-1071.9,-0.8/-1071.3,-4.1/2','2ep',rooms(3.35,false)],
 [19149,3,'-1072.5,2.5/-1071.9,-0.8/1','2ep',rooms(3.354,true)],
 [19145,5,'-1073.2,5.8/-1072.5,2.5/2','2ep',rooms(3.366,false)],
 [19147,3,'-1073.8,9.1/-1073.2,5.8/1','2er',rooms(3.333,true)],
 [19145,1,'-1074.4,12.2/-1073.8,9.1/2','2er',rooms(3.155,false)],
 [19142,2,'-1075.8,19.3/-1074.4,12.2/1','2er',rooms(3.481,true,3.755)],
 // White balcony and two door leaves, then the vented sectional door.
 [19229,11,'-1077.5,-24.5/-1078,-22/2','F5415',{...chalk,ground:[[.253,.846,'carbon',.091,2.426],[.731,.986,'portada',.069,2.443]],
   upper:[[.549,1.197,'nogal',.164,2.458]],rails:[[.551,2.193,.474,'forja',iron,1,1,[.106,.266,.593,.881]]]}],
 [19229,10,'-1077,-27.5/-1077.5,-24.5/2','F5415',{...chalk,ground:[[.487,1.268,'media',.831,2.177,trim,iron]],
   upper:[[.486,1.24,'media',.814,2.203,trim,iron]],pipes:[.944]}],
 [19231,8,'-1078.1,-21.5/-1078.5,-19.2/1','2eq',roller],
 [19231,9,'-1078.5,-19.2/-1079.2,-15.8/1','2eq',{...roller,ground:[leaf],surround:cream,
   ledges:[[.5,2.633,.102,2.318,.09,'#835740'],[.5,.044,.126,2.306,.107,'#664334']],
   panels:[[.5,2.558,.157,1.99,.117,'liston','#6e4836','#987153'],[.5,2.526,2.056,.449,.141,'lamas','#674431','#926853']]}],
 [19232,5,'-1079.2,-15.8/-1080.2,-10.2/1','2eq',{tone:'#ece2d5',trim:trim,plain:true,ledges:[[.5,5.717,3.409,.163,.161],[.5,5.522,3.563,.134,.074]]}],
 [20656,0,'-1032.6,-157.7/-1029.8,-165/1','F5781',{tone:'#f9f2e1',trim,plain:true,cap:['ático',0,.238,trim],
   dado:['#d49560',1.099,'cuadro'],surround:'#cec6ac',
   ground:[[.243,1.524,'carbon',.907,2.308,'#ffffff',iron],[.682,3.235,'persiana',.036,2.576,'#b6b8b2']],
   disks:[[.68,2.967,.067,'#504a43']],ledges:[[.683,.045,.065,2.531,.119,'#72746f']]}],
 // La Torre. The street runs obliquely to the long hotel front.
 [19766,15,'-913.9,-13.5/-916.8,16.1/5','2ee',{...lemon,upper:[.058,.152,.839,.937].map(t=>[t,1.673,'media',.787,2.184]),
   strips:[[.226,1.591,gold,'travertino'],[.772,1.602,gold,'travertino']],
   loggias:[{t:.498,w:14.316,d:1.598,guard:1.028,wall:.357,bay:4,partition:'#eed8ba',rail:cream,
     lining:'#c8af90',inside:'#b49a7d',posts:[[.499,.216,.019]],relative:true,
     slots:[0,1,2,3].flatMap(j=>[[(j+(j%2?.793:.207))/4,1.153,.372,2.119,'vidrio'],
       [(j+(j%2?.381:.619))/4,.724,.872,1.518,j===2?'cerrada':'media']])}],
   ledges:[[.422,16.912,3.014,.297,.796,'#473f38']]}]
]
