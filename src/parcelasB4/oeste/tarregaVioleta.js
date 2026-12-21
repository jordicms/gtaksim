import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door,rail,chalk} from '../casas.js'
import {edges,flight,mouth} from './piezas.js'

// The long violet block. Five boxes hang from the first floor on
// concrete brackets, a separate BU each. Shutters below stay flush.
const violet='#87849c',lilac='#d9d3e0',concrete='#a8a4a6',metal='#5a5a66'
const step=3.158,at=[-853,221.4],all=[6,6*step]
const roller=(t,w=2.463,c='#b9b2a6')=>mouth(t,w,c,2.643)
const base={tone:violet,trim:lilac,plain:true}
const win=(t,w=1.193,m='persiana')=>pane(t,w,m,.914,2.337,chalk)
const slab=w=>[[.5,w,step-.184,.224,.683,concrete]]
const bracket=[[.5,.243,step-.437,.267,.627,concrete]]
const wall=(w,door,m)=>({...base,ground:[door],recesses:[[0,.187,'#6f6c84']],upper:[win(.5,Math.min(1.293,w-.6),m)],
 ledges:slab(w)})
const hall={...base,ground:[roller(.183,2.106),door(.553,1.504,'#6c6a72','portal',2.561),roller(.841,1.732,'#b0aeb0')],
 recesses:[[0,.187,'#6f6c84'],[1,.914,'#e6dcc8'],[2,.187,'#6f6c84']],
 upper:[win(.181),win(.497,1.193,'media'),win(.823)],
 patches:[...[-1,1].map(s=>[.553+s*.1267,.241,.06,2.594,'#e6dcc8']),[.553,1.984,2.561,.224,'#e6dcc8'],
   ...[1,2,3,4,5].map(n=>[.497,2.186,n*step+.053,step-.107,lilac])],ledges:slab(6.893)}
const under=(...ground)=>({...base,groundOnly:true,ground,recesses:ground.map((_,j)=>[j,.187,'#6f6c84'])})
// The box parapets are paler than the wall behind their openings.
const box=w=>({tone:lilac,trim:lilac,plain:true,
 loggias:[{from:0,t:.5,w:w-.327,d:1.284,wall:.973,guard:1.167,kind:'barras',rail:metal,lining:violet,inside:'#9995ad',soffit:.317,
   relative:true,slots:[[.314,1.413,.064,2.244,'cerrada','#d4cfca'],[.782,.943,.927,1.317,'media','#d9d9dc']]}]})

const eastFace={...base,ground:[pane(.171,1.683,'media',.943,2.347,chalk),mouth(.418,2.846,'#a3a6ac',2.643,'seccional'),
   pane(.802,1.843,'galeria',.943,2.293,chalk),pane(.418,2.846,'galeria',2.747,3.034,chalk)],
 recesses:[[1,.187,'#6f6c84']],upper:[win(.091,.971),win(.264,1.094),win(.413,1.227,'media')],
 patches:[[.742,5.146,step+.067,step*5-.096,lilac]],ledges:[[.5,10.209,step-.147,.171,.127,concrete]]}
const stack={...base,tone:lilac,upper:[win(.5,.843)],patches:[1,2,3,4,5].map(n=>[.5,1.792,n*step-.084,1.036,violet])}

// Second volume, between the forecourt and the private passage.
const white='#e9e6ec'
const blind={tone:violet,trim:white,plain:true,ground:[mouth(.614,1.852,'#a19f9d',2.264)],recesses:[[0,.187,'#6f6c84']],
 patches:[[.5,3.986,step+.053,step*5-.069,white]]}
const curved={tone:violet,trim:concrete,plain:true,ground:[mouth(.518,2.693,'#eceae7',2.856,'seccional')],recesses:[[0,.187,'#6f6c84']],
 upper:[pane(.341,1.547,'cerrada',.064,2.304,chalk),pane(.783,.942,'media',.914,2.304,chalk)],
 patches:[[.5,3.884,2.941,.197,'#4a4a52','lamas']],rails:[rail(.5,3.873,.714,metal)],slab:'#6c687f'}
const endBay={tone:violet,trim:concrete,plain:true,upper:[pane(.5,1.043,'media',.914,2.304,chalk)],rails:[rail(.5,1.586,.714,metal)],slab:'#6c687f'}
const passage={tone:white,trim:concrete,plain:true}
const south=w=>({...passage,ground:[pane(.5,Math.min(2.263,w-.4),'lamas',2.024,2.714,metal)],
 upper:[pane(.293,w*.294,'cerrada',.064,2.304,chalk),pane(.741,w*.233,'media',.914,2.304,chalk)]})
const shelf={tone:white,trim:concrete,plain:true,loggias:[{from:0,t:.5,w:3.973,d:.897,wall:.947,guard:1.112,kind:'barras',rail:metal,
 lining:white,inside:violet,relative:true,slots:[[.31,1.423,.064,2.233,'cerrada','#ddd9d6'],[.757,.904,.914,1.321,'media','#dedee0']]}]}
const plate=w=>({...passage,upper:[pane(.5,w*.44,'media',.914,2.304,chalk)]})

export const tarregaVioleta=[
 ...edges([
 [18867,26,'-816.8,221.2/-811.9,221.2/6','45ah',{...wall(4.9,roller(.5,2.873,'#8b8792'),'media'),upper:[win(.267),win(.741,1.193,'media')]}],
 [18867,24,'-821.5,221.8/-816.8,221.8/6','45ah',under(roller(.5,2.914))],
 [18867,22,'-824.8,221.2/-821.5,221.2/6','45ah',wall(3.3,roller(.5,2.294,'#b9b2a6'))],
 [18867,20,'-829.8,221.8/-824.8,221.8/6','45ah',under(roller(.5,2.914,'#8b8792'))],
 [18867,18,'-833.4,221.2/-829.8,221.2/6','45ah',wall(3.6,roller(.5,2.294),'media')],
 [18867,16,'-837.9,221.8/-833.4,221.8/6','45ah',under(roller(.5,2.784))],
 [18867,14,'-841.3,221.2/-837.9,221.2/6','45ah',wall(3.4,roller(.5,2.284,'#d3cfc6'))],
 [18867,12,'-846,221.8/-841.3,221.8/6','45ah',under(roller(.5,2.814,'#c9c5bd'))],
 [18867,10,'-852.9,221.2/-846,221.2/6','45ah',hall],
 [18867,8,'-857.3,221.8/-852.9,221.8/6','45ah',under(roller(.5,2.764,'#b0aeb0'))],
 [18867,27,'-811.9,221.2/-811.3,231.4/6','45ai',eastFace],
 [18867,28,'-811.3,231.4/-811.1,233.2/6','45ai',stack],
 [18867,29,'-811.1,233.2/-812.7,233/6','45ai',blank(violet)]],at,all),
 [18872,0,'-852.9,221.8/-857.3,221.8/6','45ah',flight([4,0,-852.9,221.8,2,-857.1,221.2],lilac,5,step,at,0)],[18872,2,'-857.1,221.2/-852.9,221.2/6','45ah',box(4.2)],
 [18874,0,'-841.3,221.2/-841.3,221.8/6','45ah',flight([4,0,-841.3,221.2,2,-846,221.8],lilac,5,step,at,1)],[18874,3,'-846,221.2/-841.3,221.2/6','45ah',box(4.7)],
 [18876,0,'-833.4,221.2/-833.4,221.8/6','45ah',flight([4,0,-833.4,221.2,2,-837.9,221.8],lilac,5,step,at,1)],[18876,3,'-837.9,221.2/-833.4,221.2/6','45ah',box(4.5)],
 [18878,0,'-824.8,221.2/-824.8,221.8/6','45ah',flight([4,0,-824.8,221.2,2,-829.8,221.8],lilac,5,step,at,1)],[18878,3,'-829.8,221.2/-824.8,221.2/6','45ah',box(5)],
 [18879,0,'-816.8,221.2/-816.8,221.8/6','45ah',flight([4,0,-816.8,221.2,2,-821.5,221.8],lilac,5,step,at,1)],[18879,3,'-821.5,221.2/-816.8,221.2/6','45ah',box(4.7)],
 [18873,0,'-812.5,249.3/-813.5,249.3/6','45al',{...house([8,0,-812.5,249.3,4,-814.6,239.7],violet,all,at),tone:violet}],
 [18873,7,'-812.3,245.3/-812.5,249.3/6','45al',blind],
 [18875,0,'-812.3,245.3/-813.3,245.3/5','45al',{...house([5,0,-812.3,245.3,2,-813.1,239.8],violet,all,at),tone:violet}],
 [18875,3,'-812.2,239.8/-812.2,243.7/5','45al',curved],
 [18875,4,'-812.2,243.7/-812.3,245.3/5','45al',endBay],
 [18858,0,'-861.6,246.2/-859.9,237.4/6','45al',house([40,0,-861.6,246.2,20,-833,248.6],white,all,at)],
 [18858,10,'-813.5,249.3/-820.5,249.2/6','45al',south(7)],
 [18858,12,'-820.5,247.9/-825.3,247.7/6','45al',{...passage,groundOnly:true}],[18858,18,'-828.5,247.6/-832.9,247.4/6','45al',{...passage,groundOnly:true}],
 [18858,24,'-836.1,247.3/-841,247/6','45al',{...passage,groundOnly:true}],[18858,31,'-844.2,246.9/-849,246.7/6','45al',{...passage,groundOnly:true}],
 [18858,15,'-825.4,249.9/-828.6,249.8/6','45al',plate(3.2)],[18858,21,'-833,249.6/-836.2,249.5/6','45al',plate(3.2)],[18858,28,'-840.9,249.2/-844.3,249.1/6','45al',plate(3.4)],
 [18858,35,'-848.7,248.9/-855.4,248.6/6','45al',south(6.7)]
]
