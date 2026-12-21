import {blank,outline,grille,canopy} from './casas.js'

// The long, mostly blind return of the brick block at Martí 17.
// Complete only the missing edges of BU 22414. The other five sides
// keep the A4 survey and its joint with the terrace behind the wall.
const brick='#bf8264',trim='#ebd4b8',white='#fff9ed',joint=[-663.4,-172.3]
const bond={...blank(brick),trim,finish:'ladrillo',roofTone:'#c4a393'}
const cornice=(w,rise=.65)=>({...bond,crest:[[0,rise],[1,rise]],
 ledges:[[.5,w,5.621,.923,.166,trim],[.5,w+.08,5.556,.07,.221,'#f5e4ce']]})
const rib=(t,h=5.644)=>[t,.148,-.211,h+.224,.153,'#a76449']
const bevel=[[0,.627],[.232,.627],[.381,1.121],[.461,1.236],[.553,1.312],[.626,1.307],[.721,1.196],[.798,1.042],[1,.616]]
const band=(w,ts=[])=>{
 const f=cornice(w)
 return {...f,crest:bevel,ledges:[...f.ledges,...ts.map(t=>rib(t))]}
}
const screen=t=>[.376,3.257].flatMap(y=>[[t,1.778,y,2.104,white,'celosia']])
const east=[.229,.446,.754]
const south=cornice(19.106),returning=band(8.007,[.086,.16,.253,.835,.911])
export const ediculo=[
 [22413,0,'-667.7,-189.5/-667.3,-199.9/1','32bd',{...outline([4,2,-659.3,-199.6,3,-659.8,-189.1],brick,joint,[2,6.5],bond),...band(10.506,[.121,.186,.793,.879])}],
 [22413,1,'-667.3,-199.9/-659.3,-199.6/1','32bd',{...returning,patches:screen(.451)}],
 [22414,3,'-673.5,-183.2/-668,-183/2','32be',cornice(5.582)],[22414,4,'-668,-183/-667.7,-189.5/2','32be',band(6.574,[.25,.78])],
 [22414,5,'-667.7,-189.5/-659.8,-189.1/2','32q',bond],[22414,6,'-659.8,-189.1/-659.3,-199.6/2','32q',bond],
 [22414,7,'-659.3,-199.6/-640.3,-198.8/2','32at',{...south,patches:screen(.261),ground:[.112,.549,.792].map(t=>grille(t,1.241,1.082,2.33)),
   ledges:[...south.ledges,rib(.016),rib(.929),rib(.974)],
   machines:[[.126,3.334,.363],[.57,3.221,.356],[.811,3.312,.351]]}],
 [22414,8,'-640.3,-198.8/-640.8,-186.7/2','32bc',{...cornice(12.224),ground:east.map(t=>grille(t,1.273)),
   ledges:[...east.map(t=>canopy(t,1.596,.415,2.329,white)),[.5,12.254,5.561,1.001,.164,trim]]}],
 [22414,9,'-640.8,-186.7/-638,-186.6/2','32bc',cornice(2.87)],
 // Stair head visible behind the parapet. The rest of the roof is
 // screened from the street. Keep its three-level height.
 [22415,0,'-651.2,-179.5/-650.8,-186.1/3','32bd',{...outline([4,2,-643.7,-185.6,3,-644.2,-179.2],trim,joint,[3,9.7]),cap:['ático',0,.227,white]}],
 [22415,1,'-650.8,-186.1/-643.7,-185.6/3','32bd',{...blank(trim),patches:[[.597,.821,8.094,.824,white,'ojo']]}]
]
