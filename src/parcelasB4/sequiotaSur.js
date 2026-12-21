import {pane,blank} from '../parcelasB3/casas.js'
import {house,door,rail,shade,chalk} from './casas.js'

// The two broad blue surrounds face Sequiota. Their return on Peris
// is graphite and pale grey instead. Neither is a projecting balcony.
const cobalt='#365497',ivory='#f7f5ee',glass='#d6e0e1',metal='#3a4044',crimson='#aa464b'
const light=(x,w,open=false)=>pane(x,w,open?'media':'persiana',.116,2.573,open?'#cad9e2':'#697784')
function bay(width,tone=cobalt){
 const l=light(.292,width*.387),r=light(.695,width*.388,true)
 return {tone,trim:tone,rows:[[l,r],[r,light(.292,width*.387,true)]],
   rails:[rail(.486,width*.799,.164,glass,'mate')],guard:.862,
   ledges:[3.217,6.434].map(y=>[.5,width*.849,y+.985,.047,.193,metal]),
   strips:[[.495,width*.85,metal]]}
}
function slim(axes){
 const widths=axes.map(([x,w])=>rail(x,w,.169,glass,'mate'))
 return {tone:ivory,trim:metal,upper:axes.map(([x,w],j)=>light(x,w,!!j)),rails:widths,
   ledges:axes.flatMap(([x,w])=>[3.217,6.434].map(y=>[x,w,y+.986,.042,.183,metal]))}
}
const peris={tone:ivory,trim:ivory,plain:true,tallShop:.631,
 ground:[pane(.152,1.657,'vidrio',.06,2.731,'#636d74'),door(.667,3.051,'#aeabab','persiana',2.449)],
 recesses:[[0,.866,'#b9b8b4'],[1,.201,ivory]],
 patches:[[.031,.453,-1.318,10.971,'#aaa59e','travertino'],[.359,1.579,-1.143,1.067,crimson],
   [.918,1.202,-1.145,1.043,crimson],[.342,.614,-.045,2.984,'#ece8df'],
   [.63,.387,1.974,.124,'#ae2b33'],[.63,.127,1.842,.391,'#ae2b33']],
 bays:[[0,.064,slim([[.633,1.047]])],[.341,.953,bay(5.493,'#c7c3bb')],[.962,.112,slim([])]],
 ledges:[[.348,.128,3.128,6.432,1.041,metal],[.957,.164,3.052,6.566,1.072,metal]]}
const vitrine=(x,w)=>pane(x,w,'luna',.749,2.686,'#a4aaa8')
const cross={tone:ivory,trim:ivory,tallShop:.631,plain:true,
 ground:[vitrine(.147,3.461),vitrine(.456,2.962),vitrine(.677,3.236),
   door(.892,1.514,glass,'vidrio',2.753)],
 recesses:[[3,.351,ivory]],
 patches:[[.418,15.426,-1.099,1.249,crimson],[.974,.734,-1.044,1.195,crimson],
   [.144,3.612,2.382,.477,'#545352','lamas'],[.884,2.181,2.301,.461,'#474849','lamas']],
 bays:[[0,1.029,bay(5.194)],[.282,.039,slim([[.241,.777],[.592,1.319]])],
   [.583,.891,bay(5.018)],[.855,.032,slim([[.467,1.013]])]]}

// CP 5514. Keep both painted shutters and the entrance of the laundry.
// The third bay is an open loggia with a perforated privacy screen.
const biscuit='#e6c6a9',screen='#dfdad1',brick={tone:biscuit,trim:chalk,finish:'ladrillo'}
const rect={...brick,upper:[pane(.51,1.786,'vidrio',.232,2.638,'#e1e2dd')],
 patches:[[.51,1.814,5.862,.491,'#aaa398']]}
const wash={...brick,plain:true,finish:null,commonFloors:true,align:[-847.73,98.33],storeys:[3,10.057],
 bays:[[0,0,rect],[.253,.033,{tone:'#dac5b0',curved:{rise:.916,panes:4,guard:.988}}],
   [.545,0,{...brick,loggias:[{t:.424,w:1.75,d:1.478,wall:.079,guard:1.061,kind:'calado',rail:screen}],
     strips:[[.669,.639,screen,'calado']]}],[.689,0,rect]],
 ledges:[[.5,14.911,9.966,.126,.159,'#e6d5bd']]}
const bluePin=[-824.2,118.6],back=blank('#efe6d9')
export const sequiotaSur=[
 [19656,4,'-837.9,102.4/-820.9,109.6/3','41ch',house([7,0,-824.2,118.6,6,-820.2,118.4],ivory,[3,10.282],bluePin,cross)],
 [19656,5,'-820.9,109.6/-820.2,118.4/3','41cf',peris],
 [19655,24,'-830.1,122.4/-839.2,121.8/4','41bs',house([25,6,-824.7,112.3],ivory,[4,12.836],bluePin,back,back)],
 [19659,0,'-831.8,117/-834.4,116.8/5','F5515',house([13,5,-830.2,111.8],ivory,[5,14.31],bluePin)],
 [19651,1,'-851.6,96.6/-837.9,102.4/3','41cj',wash],
 [19652,7,'-851.8,100.6/-838.2,106.4/4','41bv',house([17,0,-850.8,125.2],ivory,[4,12.573],wash.align,back,back)],
 [19653,0,'-843.3,119.3/-848.6,119/5','F5514',house([4,3,-843.1,115.8],ivory,[5,14.337],wash.align)]
]
