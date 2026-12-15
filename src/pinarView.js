import {kit,ivory,sand,white,ink,wood,clay} from './hotelGardens.js'
import {pinarSites as sites} from './pinarlandia.js'
import {pinarProp} from './pinarProps.js'
import {cover} from './ribaltaGardens.js'
import {terraceTable} from './beachBusinessView.js'
import {vilamarView} from './vilamarView.js'
import {barcelonaView} from './barcelonaView.js'

const cream='#f7e6c6',iridium='#515451',iron='#363b3e',oak='#935b38',teal='#2c6956'
const garnet='#862b32',tile='#d0b396',coral='#bd755c',bright='#f3c549',blue='#1e4692'
const half=Math.PI*.5

// Awning slopes down from the wall. The scallops and the inscription
// follow its front edge, leaving the view from the entrance clear.
function awning({b,o,sign},x,start,end,y,w,depth,c,caption='',color=ink){
 const d=end-start,z=(start+end)*.5
 b(c,x,z,y+depth*.5,w,.075,Math.hypot(d,depth),0,Math.atan2(depth,d))
 b(c,x,end,y-.145,w,.315,.075)
 if(caption)sign(caption,x,end+.047,y-.144,Math.min(w*.946,caption.length*.295+.526),.318,c,color)
 const count=Math.ceil(w/.478)
 for(let i=0;i<count;i++){
   const u=x+w*((i+.5)/count-.5)
   o(c,u,end,y-.291,w/count*.52,.094,.035)
 }
 for(const s of [-1,1])b(iridium,x+w*.496*s,z,y+depth*.5-.062,.06,.062,d,0,Math.atan2(depth,d))
}

function tiled({b,t},x,z,h,w,d,slope=.37){
 b(clay,x,z,h,w,.131,d,0,slope)
 const n=Math.ceil(w/.189)
 for(let j=0;j<n;j++)
   t(['#bc603c','#c8794c','#b56545','#d8835d','#b0603e'][j%5],x+(j/n-.5)*w,z,h+.072,.077,d+.131,.073,0,half+slope)
 for(let j=0;j<=4;j++){
   const u=(j/4-.5)*d
   b('#995638',x,z+u*Math.cos(slope),h+.107-u*Math.sin(slope),w,.037,.046,0,slope)
 }
 b(sand,x,z+d*.473,h-d*.5*Math.sin(slope)-.083,w,.133,.093)
}

function lightString({b,o},x,z,w,top){
 for(let j=0;j<20;j++){
   const t=(j+.5)/20,u=x+w*(t-.5),y=top-.367*Math.sin(Math.PI*t)
   b(iron,u,z,y,w/20+.013,.018,.02,0,0,-1.152*Math.cos(Math.PI*t)/w)
   if(j%2){
     b(ink,u,z,y-.081,.057,.127,.057)
     o('#ffdf9a',u,z,y-.173,.078,.099,.071)
   }
 }
}

function arcade(view){
 const k=kit(view,sites.galeria),{b,floor,q}=k
 floor('#dcc9b4',21.911,3.54,64.162,7.058,.064,'#dac3ae')
 floor('#ba8367',42.097,-1.122,22.189,9.037,.081,'#c8886b')
 for(const [x,w] of [[-.091,16.494],[16.393,16.304]]){
   const deck=kit(view,q(x,0))
   deck.floor(tile,0,2.073,w,4.118,.086,'#d7bda5')
   tiled(deck,0,.457,3.617,w+.196,1.843)
   for(let j=0;j<6;j++)deck.floor('#ab8970',0,.106+j*.692,w,.019,.09)
   for(let j=0;j<20;j++)deck.floor('#b09278',w*(j/20-.5),2.073,.018,4.12,.091)
 }
 awning(k,-.216,.48,3.842,2.656,16.053,.534,cream,'Restaurante Pinarlandia','#60442f')
 for(const x of [-7.925,7.729]){
   for(let i=0;i<5;i++)b(white,x,.402+i*.739,2.668,.056,.073,.827,0,.154)
   for(let i=0;i<12;i++){
     b(white,x,.158+i*.22,1.303,.094,2.378,.04)
     b(white,x,1.345,.108+i*.21,.086,.041,2.475)
   }
 }
 const c=kit(view,sites.trattoria)
 awning(c,0,.41,3.691,2.717,16.174,.282,garnet,'La Clandestina',ivory)
 for(let j=0;j<=10;j++)c.b(white,1.523*(j-5),2.004,2.763,.084,.093,3.514,0,.084)
 for(let i=0;i<2;i++)lightString(c,i?4.03:-4.026,3.772,7.97,2.653)
 c.b(oak,-7.076,4.049,2.83,1.216,1.231,.184)
 c.sign('PIZZA',-7.076,4.152,2.972,1.064,.472,cream,garnet)
 c.sign('TRATTORIA',-7.076,4.153,2.518,1.064,.41,cream,garnet)
 // The actual basement is outside the playable footprint. Show the
 // shaded opening behind the portico without an invisible drop.
 const r=kit(view,q(27.829,0))
 r.floor('#aaa398',0,-1.23,5.442,8.398,.086,'#b3aca2')
 r.b(iron,0,-5.337,1.313,5.167,2.647,.11)
 for(let j=0;j<21;j++)r.b('#606864',0,-5.266,.106+j*.119,5.162,.052,.041)
 for(let j=0;j<9;j++)r.floor(white,0,-4.55+j*.849,4.552,.115,.091)
 for(let j=0;j<=6;j++)r.b(oak,(j-3)*.827,1.154,2.946,.15,.196,4.573)
 r.b(oak,0,3.042,2.815,6.228,.288,.29)
 tiled(r,0,2.163,3.358,6.446,2.831,.289)
 r.sign('PINARLANDIA',0,3.741,2.855,4.647,.458,cream,blue)
 const p=kit(view,sites.pizza)
 tiled(p,0,.348,3.698,21.861,1.696)
 awning(p,0,.674,8.441,2.716,20.724,.477,'#d7b58b','Cafetería Churrería Benicasim','#704e37')
 for(const x of [-9.638,-5.53,-2.14,1.951,6.417,10.403])p.b(white,x,4.534,2.868,.094,.094,7.903,0,.065)
 for(const x of [-4.785,4.974]){
   p.b(oak,x,9.091,1.336,2.483,1.309,.145)
   p.sign(x<0?'DESAYUNOS':'PIZZAS',x,9.179,1.735,2.346,.393,cream,garnet)
   p.sign(x<0?'CHURROS':'PARA LLEVAR',x,9.18,1.371,2.346,.315,cream,ink)
   for(let i=0;i<4;i++)p.b(i%2?oak:cream,x,9.181,.849+i*.081,2.289,.073,.024)
 }
 for(let j=0;j<7;j++){
   const x=-6.684+j*4.676
   for(const a of [-.416,.416])b('#eabe38',x,6.576,.093,4.758,.027,.063,a)
 }
 for(const z of [5.586,7.622])floor('#ecbf34',7.349,z,32.626,.113,.092)
}

function shops(view){
 const k=kit(view,sites.serra),{floor,q}=k
 floor('#c4806b',.362,2.758,66.94,5.507,.083,'#c98a71')
 floor('#dcc9af',.19,5.549,66.784,.277,.09)
 for(let j=0;j<23;j++)floor('#aa6a54',3.015*(j-11),2.739,.027,5.449,.088)
 for(let j=0;j<5;j++)floor('#ad6b58',0,1.09*j+.126,66.774,.021,.089)
 const p=kit(view,sites.princi)
 for(let j=0;j<4;j++)awning(p,-7.666+j*5.101,.175,1.927,2.449,5.038,.356,ivory,['SUPERMERCADO','CARNICERÍA','VERDULERÍA','PAN DE PUEBLO'][j],teal)
 const g=kit(view,sites.gelats)
 g.b(white,3.483,.873,2.791,.063,.078,1.543)
 g.t(blue,3.467,1.482,2.326,.571,.116,.568,0,0,half)
 g.t(white,3.483,1.482,2.326,.489,.129,.489,0,0,half)
 for(const s of [-1,1])g.sign('Ángelo',3.482+.08*s,1.482,2.324,.943,.268,white,blue,half*s)
 const r=kit(view,q(36.474,0))
 for(const s of [-1,1])r.floor(coral,2.363*s,-4.938,2.281,20.978,.074)
 for(let i=0;i<7;i++)r.floor(white,.024,5.938+i*1.013,3.712,.473,.101)
 const a=kit(view,sites.bierzo)
 a.floor('#c9b297',0,3.812,26.813,7.627,.079,'#cfbda4')
 awning(a,0,.298,3.605,2.801,26.244,.486,white,'Del Bierzo y Galicia',blue)
 for(let j=0;j<9;j++)kit(view,a.q(-12.235+j*3.033,11.346,.435)).floor(white,0,0,.081,5.607,.076)
 const m=kit(view,sites.pollo)
 m.floor(tile,0,3.296,10.543,6.581,.078,'#d6b79f')
 awning(m,0,.07,6.574,2.493,10.708,.747,cream)
 m.b('#282724',0,6.643,2.441,10.718,.439,.132)
 m.sign('MESÓN DEL POLLO',0,6.727,2.451,4.676,.419,'#282724',white)
 for(const x of [-5.21,5.209])m.b(ink,x,3.269,2.367,.162,.291,6.58)
}

export function pinarView(view){
 shops(view)
 arcade(view)
 vilamarView(view,awning,tiled)
 barcelonaView(view,awning)
 for(const item of view.plan.props)pinarProp(view,item)
 for(const shade of view.plan.shades)cover(view,shade,sites)
 for(const {origin,x,z,y,palette} of view.plan.dining)terraceTable(view,origin,x,z,y,palette)
}
