const paper='#fffdf7'
const recess={tone:paper,plain:true,ground:[],upper:[],continuation:true}
const back={tone:'#e8dece',plain:true,ground:[],upper:[]}
// Heights and outer perimeter stay on the original BU. Depth of the
// unglazed terrace and of the rear screen are perspective estimates.
const porch={
 depth:4.683,foot:6.227,lip:.236,posts:[[.162,.491,.254],[.608,.573,.235],[.895,.554,.251]],
 rail:'#575649',white:[4],glass:{4:[[1,.898,1],[2,0,.926]]},
 shade:{7:[[2,.221,.987]],8:[[2,.138,.875]],10:[[2,.26,1]]},
 screen:[1,2],doors:[[.252,.264],[.683,.291]]
}
// The opposite end is the other tower. F1280 and the November 2024
// view from La Corte show a *blind* brick half beside ten inset cream
// parapets. Keep the two separate BU lines and their 30 cm step.
const west={...back,align:[-110,-177],tone:'#f2eadc',trim:paper,roofTone:'#afa49b'}
const end={...west,tone:'#775347',finish:'ladrillo',courses:[paper,0,.255,0]}
const balconies={...west,
 loggias:[{t:.5,w:3.765,d:1.518,wall:1.006,guard:0,soffit:.619,lining:'#e2d9c8',
   inside:'#938878',blind:'galeria',glass:[1,8]}],
 patches:Array.from({length:10},(_,i)=>[.5,3.892,(i+1)*34.5/11+.008,.064,'#aea394'])}
export const tamarindo=[
 [938,8,'-113,-172.6/-121,-172.2/11','F1280',{...west,upper:[[.332,2.1,'media'],[.735,1.764,'galeria']],courses:[paper,0,.31,0]}],
 [938,9,'-121,-172.2/-121.2,-176.1/11','7a',balconies],
 [938,10,'-121.2,-176.1/-120.9,-176.1/11','7a',west],
 [938,11,'-120.9,-176.1/-121,-180.1/11','7a',end],
 [938,12,'-121,-180.1/-112.1,-180.6/11','F1280',{...west,tone:'#d9c4a8',courses:[paper,0,.22,0],
   upper:[[.249,1.792,'cerrada'],[.641,3.109,'media']],strips:[[.062,1.08,end.tone,'ladrillo',0]]}],
 [937,4,'-112,-177.3/-112.1,-180.6/12','F1280',{...end,whole:[6,0,-105.3,-180.9,2,-110.5,-178.4],rest:end}],
 [894,0,'-60.6,-183.8/-60.7,-184.9/11','F1273',{...back,whole:[9,2,-52.4,-185.5,3,-51.5,-173.4,4,-61.5,-172.6],rest:back,roofTone:'#e6ddd0'}],
 [894,1,'-60.7,-184.9/-52.4,-185.5/11','F1273',recess],
 [894,2,'-52.4,-185.5/-51.5,-173.4/11','7dc',{...recess,continuation:false,galleryProfile:porch}],
 [894,3,'-51.5,-173.4/-61.5,-172.6/11','7r',recess]
]
