import {paintCarPark} from './bayerParkingView.js'
import {kit,ink,white,ivory,wood,sand,green,light} from './hotelGardens.js'
import {bayerSites as sites,bayerRoofs} from './bayer.js'
import {merchants,berries} from './bayerPaint.js'
import {pinarProp} from './pinarProps.js'
import {terraceTable} from './beachBusinessView.js'
import {materialDeCopa} from './flora/follaje.js'
import {Color} from 'three'

const iron='#404449',steel='#aeb5b6',night='#23272b',wine='#802636',stone='#cec2ad'
const amber='#d79b5a',poppy='#c33936',berry='#c84573',pine='#345d38',olive='#688640'
const coffee='#593d2e',chestnut='#945733',yellow='#f3b331',turquoise='#408789',sky='#457ca7'
const cobalt='#224883',brass='#bf9250',pearl='#f1ddbf',half=Math.PI*.5

const roofs={
 sun:['#e9d8b8',coffee,'ALSO',2.296,ink],
 wine:['#ede9db',iron,'VELVET',2.116,wine],
 tan:['#ead9b5',chestnut,'ALAMEDA 55',2.91,coffee],
 berry:['#f4ecda',coffee,'la pimienta rosa',3.764,ink],
 amber:['#e1ba7d',coffee,'MESÓN  ARROCERÍA  ESTAFETA',6.932,'#6d3321'],
 sand:['#e9d6ad',iron,'REBOST DE ROURES',3.795,coffee]
}
function pavilion(view,[name,x,a,z,w,h,style]){
 const {b,sign,o}=kit(view,sites[name])
 const [canvas,frame,letter,length,text]=roofs[style]
 const middle=(a+z)*.5,depth=z-a,peak=style==='amber'?.319:style==='wine'?.182:.257
 const v=style==='amber'?.48:style==='berry'?.439:.37
 const y=h+peak,ry=Math.atan2(peak,depth*.5),span=Math.hypot(depth*.5,peak)
 const ribs=Math.ceil(w/1.49)
 for(const s of [-1,1]){
   const edge=middle+s*depth*.5,k=x+s*(w/2-.078)
   b(canvas,x,middle+s*depth*.25,h+peak*.5,w,.064,span,0,s*ry)
   b(frame,x,edge-s*.117,h-.064,w,.136,.143)
   b(canvas,x,edge,h-v*.5,w,v,.072)
   b(frame,k,middle,h-.122,.138,.119,depth-.069)
   for(let j=0;j<=ribs;j++){
     const u=x+(j/ribs-.5)*(w-.158)
     b(frame,u,middle+s*depth*.25,h+peak*.5-.087,.063,.078,span,0,ry*s)
   }
   for(const e of [-1,1]){
     b(frame,k,e*(depth*.5-.386)+middle,h-.297,.074,.573,.078,0,-.872*e)
     b(frame,k-s*.244,edge-s*.107,h-.262,.524,.071,.085,0,0,.7*s)
   }
 }
 b(frame,x,middle,y-.097,w,.115,.126)
 b(canvas,x,middle,y,w,.08,.113)
 // The return of the valance carries the name toward the walking path.
 for(const side of [1,-1]){
   const f=side>0?z+.042:a-.042,angle=side>0?0:Math.PI
   sign(letter,x,f,h-v*.474,length,v-.017,canvas,text,angle)
   if(style==='sun'){
     const cx=x-1.397*side,cy=h-.188
     for(let j=0;j<10;j++)b(ink,cx,f,cy,.285,.017,.007,0,0,Math.PI*j/10)
     o(ink,cx,f,cy,.071,.069,.015)
   }
   if(style==='berry')for(let j=0;j<4;j++)o(j%2?berry:'#f08ead',x+side*(2.08+(j%2)*.131),f,h-.141-(j>>1)*.142,.058,.06,.025)
 }
 if(style==='amber'){
   for(const side of [-1,1]){
     const k=x+side*(w*.5-.049)
     b(canvas,k,middle,2.597,.074,.427,depth)
     for(const edge of [a+.246,z-.246])b(canvas,k,edge,1.688,.089,2.033,.438)
   }
 }
}

function tree({b,t,o,floor,seto,instance},h,view){
 floor(stone,0,0,1.419,1.331,.094)
 floor('#765334',0,0,1.197,1.134,.099)
 if(h>7)return alto({b,t,instance},h,hojaPlatano(view))
 t('#746046',0,0,1.402,.189,2.762,.173)
 t('#a19375',0,0,.382,.221,.622,.214)
 for(let j=0;j<5;j++){
   const a=j*1.257+Math.sin(h),u=Math.cos(a),v=Math.sin(a)
   const top=h-1.419+(j%3)*.131
   b('#806f59',.393*u,-.393*v,2.946,.185,1.738,.222,a,0,-.564)
   o('#8d795c',.686*u,-.686*v,3.54,.192,.208,.18)
   seto(j%2?'#b8c793':'#dee1a0',1.102*u,-1.102*v,top,1.534,1.43,1.542,a)
   seto(j%3?'#d4ce86':'#b0c896',1.311*u,-1.311*v,top+.378,1.011,.976,1.089,a+.65)
 }
 seto('#d6d89c',0,0,h-.776,1.77,1.412,1.868)
}
// Los del paseo han crecido: tronco claro, ramas largas y la copa abierta, con cielo entre medias.
// La copa lleva nombre y material propios: la del seto se cambia de cerca por un modelo
// siempre verde con ramitas rojas. Los tonos son los de noviembre: verde oliva y ocre.
const otoño=[[1.5,1.15,.62],[1.25,1.15,.65],[1.75,1.12,.6]].map(c=>new Color(...c)),copas=new WeakMap()
function hojaPlatano({plants}){
 const base=plants.Seto
 if(!copas.has(base)){
   const g=base.clone(),m=materialDeCopa('Seto')
   m.name='Copa · Plátano';g.name='Platano.Copa';g.userData={finishMaterial:m};copas.set(base,g)
 }
 return copas.get(base)
}
function alto({b,t,instance},h,copa){
 const seto=(...args)=>instance(copa,...args),[claro,oliva,ocre]=otoño
 const c=h*.42
 t('#8f8a78',0,0,.3,.24,.6,.23)
 t('#aaa592',0,0,c/2,.165,c,.155)
 for(let j=0;j<5;j++){
   const a=j*1.257+Math.sin(h),u=Math.cos(a),v=Math.sin(a),y=c+.75+(j%3)*.2
   b('#a19c88',.62*u,-.62*v,y-.35,.12,2.1,.13,a,0,-.62)
   // Copa de huevo, más alta que ancha: tres vueltas que se cierran hacia arriba.
   seto(j%2?oliva:claro,1.5*u,-1.5*v,y+.35,1.18,1.45,1.22,a)
   seto(j%3?claro:oliva,1.42*Math.cos(a+.6),-1.42*Math.sin(a+.6),c+(h-c)*.62+(j%2)*.3,1.2,1.55,1.24,a+.65)
   if(j<3)seto(j?oliva:ocre,.72*Math.cos(a*1.7),-.72*Math.sin(a*1.7),h-1.05+j*.12,1.05,1.3,1.08,a)
 }
 seto(claro,0,0,h-.45,.8,1.1,.84)
}
function twinLamp({t,b,o,point},h,lights){
 t(iron,0,0,h*.464,.076,h*.935,.076)
 for(const [y,r,d] of [[.206,.146,.35],[.483,.104,.197],[h-.823,.107,.099],[h-.414,.103,.119]])
   t(ink,0,0,y,r,d,r)
 for(const s of [-1,1]){
   b(iron,s*.313,0,h-.576,.754,.065,.067,0,0,.469*s)
   t(ink,s*.652,0,h-.367,.093,.173,.093)
   t(brass,s*.652,0,h-.309,.166,.057,.166)
   o('#fff9dc',s*.652,0,h-.082,.265,.279,.265)
   lights.push([...point(s*.652,0,h-.079,true),'bayer'])
 }
 o(brass,0,0,h-.257,.083,.162,.083)
}

function barTable(view,{origin,y,palette:[seat,frame,top]}){
 const {t,b}=kit(view,origin)
 b(top,0,0,y+1.05,.489,.077,.728)
 b(frame,0,0,y+.992,.432,.058,.603)
 t(frame,0,0,y+.525,.047,.963,.047)
 b(frame,0,0,y+.054,.397,.079,.494)
 // A crossbar under the counter supports the feet on the taller stools.
 b(frame,0,0,y+.21,.049,.043,.733)
 for(const s of [-1,1]){
   b(frame,0,.365*s,y+.21,.423,.04,.031)
   const z=.747*s
   b(seat,0,z,y+.728,.403,.078,.406)
   for(const k of [-1,1]){
     for(const a of [-1,1])b(frame,a*.161,z+k*.16,y+.354,.031,.699,.035,0,-.091*k,.089*a)
     b(frame,0,z+k*.168,y+.274,.381,.033,.031)
   }
   b(seat,0,z+s*.181,y+.826,.379,.143,.049)
 }
 b(white,0,-.189,y+1.159,.168,.135,.066)
 t(turquoise,.116,.17,y+1.177,.039,.19,.039)
 t(turquoise,.116,.17,y+1.293,.021,.067,.021)
}

function rack({b,o},kind,w,h){
 const paper=kind==='news'
 b(iron,0,-.076,h*.476,w,.905*h,.119)
 for(const x of [-w*.478,w*.478]){
   for(const s of [-1,1])b(iron,x,s*.145,h*.497,.034,h-.05,.043,0,-s*.134)
 }
 const colors=[poppy,yellow,cobalt,ivory,'#9b7895',turquoise,amber]
 const count=paper?4:3
 for(let j=0;j<count;j++){
   const y=.142+j*((h-.314)/count)
   b(white,0,.033,y,w,.054,.352)
   if(paper)for(let k=0;k<3;k++){
     const x=(k-1)*.211,t=colors[(j*6+2*k)%7]
     b(t,x,.081,y+.176,.194,.296,.043,0,-.201)
     b(white,x,.094,y+.244,.159,.036,.023,0,-.201)
     o(j%2?stone:sand,x,.124,y+.149,.049,.059,.019)
     b(iron,x,.142,y+.078,.152,.014,.026)
   }
   else for(let k=0;k<3;k++){
     const x=(k-1)*.233
     o(colors[(j*3+k)%7],x,.051,y+.124,.074,.096,.178)
     b(ivory,x,.064,y+.079,.154,.038,.314)
   }
 }
 b(paper?poppy:green,0,-.033,h-.038,w,.102,.136)
}

function board({b,sign},{w,h,name}){
 const greenBill=name==='sport'
 const f=greenBill?'#cbdb32':wood
 for(const s of [-1,1]){
   for(const u of [-1,1])b(f,u*w*.464,s*.103,h/2,.045,h,.072,0,-s*.172)
   b(ink,0,s*.088,h*.562,w-.055,h*.714,.049,0,-s*.172)
 }
 b(f,0,0,h,w,.066,.132)
 sign(greenBill?'BENI SPORT':name==='velvet'?'CAFÉ':name==='pescado'?'TAPAS':'MENÚ',0,.104,h*.777,w-.096,.142,ink,greenBill?f:ivory)
 for(let j=0;j<5;j++)b(j===1?amber:white,0,.104+.018*j,h*.68-j*.095,w*(j%2?.426:.628),.017,.024)
}
function planter({b,t,o},{kind,w,h,name}){
 const rare=kind==='potPalm',r=w*.496,c=['solea','atras','esquina','dispensa'].includes(name)?iron:rare?chestnut:stone
 t(c,0,0,.279,r*.903,.514,r*.903)
 t(c,0,0,.491,r,.121,r)
 t(coffee,0,0,.554,r*.897,.015,r*.897)
 if(rare){
   b(wood,0,0,h*.519,.092,.742,.101)
   for(let j=0;j<9;j++){
     const a=j*2.39
     o(j%3===0?green:olive,.226*Math.cos(a),-.226*Math.sin(a),h*.821,.446,.113,.091,a,0,.623+j%3*.174)
   }
 }else{
   o(pine,0,0,h*.736,r*.946,h*.256,r*.971)
   o(olive,0,0,h*.859,r*.745,h*.173,r*.807)
   if(name!=='esquina')for(let j=0;j<6;j++)
     o(j%3?berry:ivory,Math.cos(j*2.4)*r*.669,Math.sin(j*2.4)*r*.661,h*.934,.079,.077,.064)
 }
}

function prop(view,item){
 const k=kit(view,item.p),{b,t,o}=k
 const {kind,h,name,w}=item
 if(kind==='plane')tree(k,h,view)
 else if(kind==='heater'){
   // Reflector, flared housing and open bars around the glass column.
   const white='#edece6'
   b(white,0,0,.478,.392,.786,.392)
   for(let j=0;j<7;j++)b('#afb5b6',0,.198,.326+j*.059,.233,.014,.017)
   for(const a of [-1,1])for(const d of [-1,1])
     b(white,.13*a,.13*d,1.377,.028,1.13,.028,0,-.116*d,.116*a)
   t('#b9cbcc',0,0,1.377,.057,1.12,.057)
   for(const y of [.879,1.264,1.645,1.941])t('#dce2e1',0,0,y,.248-y*.076,.021,.248-y*.076)
   b(white,0,0,h-.069,.212,.118,.212)
   b(white,0,0,h,.514,.034,.514)
 }else if(kind==='renderedWall'){
   b('#e8d8ae',0,0,h/2,w,h,.152)
   b('#b5a48a',0,.047,.246,w,.48,.176)
   for(const x of [-.41,.2,.39])b('#fff7e2',x*w,.017,h/2,.247,h+.08,.277)
   b('#b6936b',0,0,h,w,.097,.222)
 }
 else if(kind==='globes')twinLamp(k,h,view.lights)
 else if(kind==='cafePost'){
   const col=['velvet','rebost'].includes(name)?iron:coffee
   b(col,0,0,h/2,.103,h,.103)
   b(ink,0,0,.198,.155,.261,.155)
 }else if(kind==='planter'||kind==='potPalm')planter(k,item)
 else if(kind==='news'||kind==='shoes')rack(k,kind,w,h)
 else if(kind==='board')board(k,item)
 else if(kind==='bollard'){
   t(iron,0,0,h*.53,.057,h,.057)
   t('#b7bfc3',0,0,h*.883,.059,.058,.059)
   t(night,0,0,h+.029,.058,.027,.058)
 }else if(kind==='produce'){
   for(let i=0;i<3;i++)for(let j=0;j<2;j++){
     const x=j*.708-.354,z=.039-.038*i,y=.173+.247*i
     b([night,cobalt,coffee][i],x,z,y,.68,.197,.064,0,-.064)
     b(ink,x,z+.033,y,.176,.041,.013)
     for(let n=0;n<10;n++)o([poppy,olive,yellow,amber,pine,wine][2*i+j],
       x+.136*(n%5-2),z+(n<5?.016:-.016),y+.113+n%3*.009,.066,.059,.024)
   }
 }else if(kind==='crates'){
   for(let j=0;j<3;j++){
     b(poppy,0,0,.188+j*.229,.451,.214,.319)
     b('#7b1d14',0,.162,.209+j*.229,.148,.053,.019)
     b(white,0,.166,.133+j*.229,.365,.015,.013)
   }
 }else if(kind==='grain'){
   t(amber,0,0,.46,.262,.739,.26)
   for(let i=0;i<7;i++)t(coffee,0,0,.211+i*.092,.278,.021,.278)
   for(let j=0;j<7;j++){
     const a=2.406*j
     o('#d7994e',.212*Math.cos(a),-.212*Math.sin(a),1.019+j%3*.047,.067,.326,.065,a,0,-.222)
   }
 }else pinarProp(view,item)
}
function quarter(view){
 for(const [site,w] of [[sites.nou,10.36],[sites.dinamic,7.19],[[-1097.25,-119.65,3.11457],3.7],[[-1093.7,-119.45,3.05359],3.4],[sites.arbas,5.49]]){
   const {floor}=kit(view,site)
   floor('#d2b39e',0,.811,w,1.531,.033)
   for(let i=0;i<w-.39;i+=.739)floor('#bc8577',i-w*.5+.343,.809,.323,1.548,.037)
   floor('#e3d3c3',0,1.679,w,.169,.04)
 }
 // The fruit shop is right against the lane. Only the high canopy
 // projects beyond its shallow counter.
 {
   const {b}=kit(view,sites.moldova)
   b('#b5c5ce',.326,.697,2.273,3.376,.057,1.239,0,.212)
   b('#dae9ed',.326,1.285,2.071,3.381,.183,.053)
   for(let i=0;i<16;i++)b('#aac4d0',-1.259+i*.211,1.285,1.988,.205,.068,.041)
   for(const s of [-1,1])b('#848c8e',.326+s*1.59,.563,2.188,.044,.058,1.059,0,.06)
 }

 // The supporting wall and the open concrete bays meet on the old parcel line.
 {
   const {q,b,y0}=kit(view,sites.mural)
   const left=-5.533,right=18.204
   const x=(left+right)*.5,w=right-left
   b('#e5d7c6',x,.158,1.255,w,2.528,.299)
   b(stone,x,.164,2.493,w,.146,.414)
   b('#776e62',x,.239,.167,w,.266,.172)
   view.paintedWall(merchants,q(x,.321),y0+1.334,w,2.113,2048)
   // Views 1bf and 1bg show a continuous two-storey frame, also on
   // the north side. The BU outline stays in place under the mural.
   const solid='#aea696'
   for(let level=0;level<2;level++){
     const a=left,width=w,cx=x,y=level*3.145+3.03
     b(solid,cx,.179,y,width,.325,.359)
     if(!level)continue
     const n=6
     const bay=(width-.225)/n
     b('#555158',cx,.166,y-1.566,width,2.976,.219)
     b('#817970',cx,.271,y-.404,width,.531,.063)
     for(let i=0;i<=n;i++){
       const u=a+.112+i*bay
       b(solid,u,.24,y-1.58,.244,2.978,.378)
       b('#756f67',u+.126,.231,y-1.58,.021,2.859,.337)
       if(i===n)continue
       const panel=u+bay*.5
       b('#847d73',panel,.299,y-2.739,bay-.224,.398,.079)
       b('#978f86',panel+.54,.298,y-1.566,.179,2.579,.089)
       b('#807469',panel,.337,y-2.245,bay-.23,.068,.094)
       b('#c7c6bb',panel,.338,y-1.97,bay-.23,.033,.052)
     }
   }
 }
 {
   const {b,q,y0}=kit(view,sites.rosa)
   b('#414145',0,.386,4.728,6.835,2.958,.157)
   view.paintedWall(berries,q(0,.481),y0+4.747,6.829,2.892,768)
   b('#252328',.876,.501,4.422,1.421,2.11,.088)
   b('#556265',.876,.558,4.53,1.298,1.815,.068)
   b(ink,.876,.626,4.545,.057,1.866,.084)
   b(iron,.876,.708,3.456,1.694,.163,.572)
   for(let j=0;j<12;j++)b(ink,.12+j*.137,.937,3.923,.028,.825,.042)
   b(ink,.876,.94,4.311,1.636,.067,.067)
 }
 for(const [key,x,y,label,color,fg,width] of [
   ['arbas',2.24,2.733,'Clínica Dental',night,white,1.001],
   ['patio',-2.638,2.731,'EL PATIO',ivory,coffee,1.016],['dulce',-1.081,2.818,'Dulcemelo',white,berry,.78],
   ['mare',-1.827,2.693,'MARE NOSTRUM',ivory,cobalt,.906],['esquina',-3.777,2.838,'El Mejillón',ink,ivory,1.003],
   ['natura',2.369,2.962,'BEAUTY LAB',white,ink,1.023]]){
   const {b,sign}=kit(view,sites[key])
   b(iron,x,.576,y+.311,.052,.054,1.156)
   b(color,x,.666,y,.081,.469,width)
   for(const s of [-1,1])sign(label,x+s*.046,.666,y+.013,width-.027,.381,color,fg,half*s)
 }
 {
   const {b,sign}=kit(view,sites.solea)
   b(night,2.638,.529,4.237,.082,2.376,.718)
   for(const y of [3.116,5.338])b(iron,2.638,.492,y,.053,.054,.924)
   for(const s of [-1,1]){
     for(const [j,glyph] of [...'Hotel'].entries())sign(glyph,2.638+s*.047,.529,5.113-.359*j,.282,.312,night,ivory,half*s)
     sign('S O L E A',2.638+s*.047,.529,3.281,.604,.159,night,ivory,half*s)
   }
 }
 {
   const {b,o}=kit(view,sites.ciento)
   for(const x of [-1.654,1.666]){
     b(chestnut,x,.832,3.697,1.401,.266,.278)
     for(let j=0;j<7;j++){
       o(j%3?green:light,x-.596+j*.201,.956,3.738,.168,.113+(j%4)*.078,.192)
       o(j%2?poppy:berry,x-.562+j*.196,1.098,3.767,.071,.061,.071)
     }
   }
 }
 {
   const {b,sign}=kit(view,sites.mala)
   b(wood,2.87,.124,1.428,.746,1.09,.154)
   sign('CARTA',2.87,.213,1.645,.648,.341,ink,white)
   for(let i=0;i<5;i++)b(white,2.87,.216,1.416-.073*i,i%2?.382:.568,.018,.023)
 }
}

export function bayerView(view){
 paintCarPark(view,sites.paseo,view.plan.parking)
 for(const item of view.plan.props)prop(view,item)
 for(const roof of bayerRoofs)pavilion(view,roof)
 quarter(view)
 for(const table of view.plan.dining){
   const {origin,x,z,y,palette,high}=table
   if(high)barTable(view,table)
   else{
     terraceTable(view,origin,x,z,y,palette)
     const {t,b}=kit(view,origin)
     const cafe=table.venue==='velvet-coffee'||table.venue==='nou-cafe'
     for(const k of [-1,1]){
       t(ivory,0,.213*k,y+.842,cafe?.098:.148,.018,cafe?.098:.148)
       t(cafe?white:pearl,0,.213*k,y+.861,cafe?.059:.117,cafe?.083:.021,cafe?.059:.117)
       t(cafe?coffee:amber,0,.213*k,y+(cafe?.907:.883),cafe?.047:.079,.014,cafe?.047:.067)
       if(!cafe)t(turquoise,.224*k,.195*k,y+.914,.044,.155,.044)
     }
     b(ink,-.284,0,y+.93,.091,.203,.092)
     t(olive,-.284,0,y+1.059,.063,.078,.062)
   }
 }
}
