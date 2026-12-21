import {blank,pane} from '../parcelasB3/casas.js'
import {joined,house,door,rail,shade,grill,chalk,iron} from './casas.js'

// One cadastral building with a light well. Querol and Peris read as
// two DIFFERENT pairs of townhouses. The two thin two-storey BU parts
// are suspended bays. Their bearing edges (3) sit against the main wall.
const centre=[-841.546,17.332],full=[3,10.284],doubles=[2,6.856]
const bay={cantilever:[3.428,3]}
const white='#fbfaf7',rose='#e7ae94',sand='#e2d2b6',apricot='#e29972'
const dark='#342b28',timber='#756048',lead='#a8a7a5'
const ironDoor=(t,w)=>pane(t,w,'carbon',.06,2.569,'#a2967c',iron)
const nine={...blank(apricot),
 ground:[ironDoor(.194,.846),door(.677,2.784,'#9b948b','persiana',2.52)],
 dado:['#ad5645',1.066],recesses:[[0,.357,'#913e35']]}
const tile='#ac6047'
const pink={...blank(apricot),trim:white,
 ground:[pane(.492,2.495,'media',.891,2.479,'#ebcfab')],
 upper:[shade(.496,2.472,'#e1d0bb',.868,2.469)],
 overlays:[0,1].flatMap(n=>[[.5,4.118,n*3.428,.202,white],[.5,2.459,.895+n*3.428,.246,iron,'barras']]),
 ledges:[[.5,4.114,6.751,.128,.083,white]],
 cap:['calado',3,.731,tile]}
const honey='#f6d69e'
const seven={...blank(honey),trim:'#fcf5e1',
 ground:[door(.531,3.072,white,'seccional',2.545)],
 upper:[shade(.236,1.598,timber,.161,2.427),shade(.81,.939,'#886035',.939,2.392)],
 rows:[null,[pane(.258,1.635,'media',.138,2.472),pane(.81,.953,'vidrio')]],
 overlays:[[.447,.541,2.084,.275,dark],[.661,.542,2.084,.275,dark],
   [.241,.838,3.794,1.821,'#cfbca4','chapaVertical']],
 patches:[3.428,6.856].map(y=>[.5,5.319,y,.31,'#af7151','ladrillo']),
 folded:[{edge:[[.019,0],[.019,.83],[.438,.83],[.659,.43],[.659,0]],to:2,pattern:'baranda'}],
 pots:[[.113,-.871,.578,3.648],[.272,-.86,.534,3.991],[.425,-.858,.558,3.604],[.566,-.679,.381,4.07]]}
const six={...blank(sand),
 ground:[ironDoor(.144,.893),grill(.699,1.481,iron,.822,2.369)]}
const buff={...blank(sand),trim:'#c6bbaa',
 ground:[shade(.307,1.426),shade(.693,1.427)],upper:[pane(.313,1.383),pane(.693,1.382)],
 patches:[[.5,3.685,.841,1.614,timber],[.5,3.685,4.269,1.615,timber]],
 cap:['barras',2,.867,iron],ledges:[[.5,3.72,6.741,.177,.118,'#ac9c87']]}
const eight={...blank('#decaae'),trim:white,surround:white,slab:white,frame:white,
 ground:[ironDoor(.246,1.327),door(.738,1.593,timber,'chapaVertical',2.676)],
 recesses:[[0,.421,'#645547']],
 upper:[pane(.247,1.071,'media',.097,2.701,timber),pane(.737,1.062,'media',.099,2.719,timber)],
 rows:[null,[shade(.244,1.041,timber,.113,2.676),shade(.736,1.048,timber,.115,2.697)]],
 rails:[rail(.494,4.492,.798,iron)],guard:.986,brow:white,rustic:white,
 cap:['ático',2,.889,'#ceb89c'],diamante:[[.518,1.92,10.735,.721,white,.094]],
 ledges:[[.5,5.762,10.184,.161,.219,white]]}
const oriel={tone:rose,trim:white,finish:'ladrillo',
 upper:[pane(.254,1.101,'media',.871,2.719,lead),shade(.501,1.139,lead,.871,2.719),shade(.753,1.088,lead,.871,2.719)],
 ledges:[[.5,4.159,3.498,.097,.097,chalk],[.5,4.114,3.697,.047,.046,chalk]]}
const eleven={trim:chalk,wallFinish:'ladrillo',tone:rose,
 ground:[ironDoor(.176,.941),door(.648,2.789,'#9f9388','persiana',2.842)],
 recesses:[[0,.439,'#ba8267'],[1,.319,'#b37959']],dado:['#ccc0af',.782,'sillar'],
 bays:[[0,.111,{tone:rose,finish:'ladrillo'}],[.224,.863,oriel],[.947,.111,{tone:rose,finish:'ladrillo'}]],
 ledges:[[.5,5.676,10.201,.168,1.052,white]]}

const ring19591=[[-855.7,21.7],[-855.3,17],[-854.7,11.7],[-844.8,12.4],[-845.3,17.2],[-852.6,16.7],
 [-852.8,18.6],[-846.4,19],[-846.6,20.8],[-841.8,21.2],[-841.5,17.5],[-843.3,17.3],
 [-842.8,12.5],[-828.3,13.5],[-827.9,17.9],[-827.5,23.7],[-843.4,22.6]]
export const dosFrentes=[
 [19591,0,'-855.7,21.7/-855.7,21.1/3','41eu',joined([32,10,-849.4,16.9,21,-842.8,12.5],sand,full,centre,
   ring19591,{0:nine,1:seven,13:six,14:eight},true,{keepCourts:true})],
 [19592,0,'-855.7,21.1/-856.6,21/2','41fe',house([4,2,-856.2,16.9],apricot,doubles,centre,{...bay,bearing:[.37,.428]})],
 [19592,1,'-856.6,21/-856.2,16.9/2','41fe',pink],
 [19596,0,'-828.2,14.1/-827,14.1/2','41eu',house([4,2,-826.7,17.8],sand,doubles,centre,bay)],
 [19596,1,'-827,14.1/-826.7,17.8/2','41eu',buff],
 [19593,0,'-849.6,18.8/-852.8,18.6/4','F5495',house([4,2,-852.6,16.7],sand,[4,12.096],centre)],
 [19594,0,'-846.4,19/-849.6,18.8/4','F5495',house([9,3,-845.3,17.2,6,-843.3,17.3],sand,[4,12.73],centre)],
 [19595,0,'-834,15.7/-831.2,15.9/4','F5495',house([4,2,-831.4,18.1],sand,[4,12.095],centre)],
 [19630,0,'-856.3,27.4/-855.7,21.7/3','41fa',house([6,3,-852.4,24.2],rose,[3,10.36],[-855.9,24.3],eleven)],
 [19629,0,'-852,27.8/-851.7,24.2/4','F5509',house([9,3,-852.3,21.9,6,-843.8,28.5],rose,[4,12.57],[-855.9,24.3])]
]
