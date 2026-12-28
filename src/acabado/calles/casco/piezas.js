import {random} from '../../../geo.js'
import {Pieza,tinta} from '../../suelo/piezas.js'

// Mobiliario propio del casco: farola de globo, bolardo negro liso, bolardo de
// piedra, papelera y alcorque enrasado. Formas y colores mirados en fotos de la
// calle; las medidas son las del juego y, lo demás, estimado.
const {PI,cos,sin}=Math
const acero=tinta('#878d8f',.42),aceroBajo=tinta('#7b8183',.5),tuerca=tinta('#5d6264',.55)
const negro=tinta('#17191a',.5),piedra=tinta('#b9ad99',.88),gris=tinta('#6f7577',.55)

// Tubo con vaina hasta la cintura, collar de bridas y globo opal con tapa.
export function globo(lejos){
 const p=new Pieza(),L=lejos?7:18
 p.torno([[0,0],[.15,0],[.15,.014],[.085,.02],[.08,.04]],L,aceroBajo)
 p.torno([[.076,.02],[.076,.96]],L,aceroBajo)
 p.torno([[.076,.955],[.112,.955],[.112,.972],[.112,.99],[.06,.99]],L,acero)
 p.torno([[.06,.985],[.05,1.03],[.048,3.5]],L,acero)
 p.torno([[.048,3.49],[.07,3.5],[.07,3.545],[.055,3.56],[.055,3.6],[.12,3.66],[.125,3.69],[0,3.69]],L,acero)
 // Tapa: el tercio de arriba del globo es metálico.
 p.torno([[.212,3.99],[.216,4.0],[.19,4.055],[.125,4.105],[.045,4.128],[.018,4.135],[.014,4.165],[0,4.17]],L,aceroBajo)
 if(!lejos){
   for(let k=0;k<4;k++){const a=k*PI/2+PI/4;p.torno([[0,.026],[.013,.024],[.013,.012]],6,tuerca,{x:.118*cos(a),z:.118*sin(a)});p.torno([[0,1.004],[.009,1.002],[.009,.99]],6,tuerca,{x:.094*cos(a),z:.094*sin(a)})}
   // Portezuela de registro.
   p.caja(.012,.26,.085,acero,{x:.073,y:.5,b:.003});p.caja(.006,.014,.014,tuerca,{x:.081,y:.58,b:0})
 }
 return p.geometria('Farola de globo')
}
export function vidrioGlobo(){
 const p=new Pieza(),n=9,y=3.885,r=.216
 return p.torno(Array.from({length:n+1},(_,i)=>{const a=-1.17+i/n*1.75;return [r*cos(a),y+r*sin(a)]}),20,[1,1,1,1]).geometria('Vidrio de globo',true)
}
export function bolardoNegro(){
 return new Pieza().torno([[0,0],[.064,0],[.064,.008],[.05,.012],[.05,.74],[.047,.745],[.047,.757],[.05,.762],[.05,.835],[.043,.855],[.024,.865],[0,.867]],16,negro).geometria('Bolardo negro')
}
export function bolardoPiedra(){
 const p=new Pieza()
 p.torno([[.157,-.03],[.157,.43]],22,piedra)
 return p.torno([[.157,.43],[.142,.47],[.1,.484],[0,.488]],22,piedra.map((v,i)=>i<3?v*1.12:v)).geometria('Bolardo de piedra')
}
// Papelera de chapa colgada del poste de la farola.
export function papelera(lejos){
 const p=new Pieza(),L=lejos?8:18,z=.245
 p.torno([[0,.5],[.12,.5],[.135,.52],[.165,.93],[.172,.935],[.172,.95],[.15,.95],[.14,.88],[.125,.6],[0,.58]],L,gris,{z})
 if(!lejos){
   for(const y of [.62,.82])p.torno([[.152+(y-.62)*.05,y-.012],[.158+(y-.62)*.05,y-.012],[.158+(y-.62)*.05,y+.012],[.152+(y-.62)*.05,y+.012]],L,tuerca,{z})
   for(const y of [.66,.86])p.caja(.05,.03,.1,tuerca,{y,z:.075,b:.003})
 }
 return p.geometria('Papelera de poste')
}
// Farola de columna de la placeta: fuste liso, cilindro de luz y tapa redonda.
export function columna(lejos){
 const p=new Pieza(),L=lejos?8:20
 p.torno([[0,0],[.13,0],[.13,.016],[.108,.022],[.106,.6],[.1,.62],[.068,.635]],L,negro)
 p.torno([[.068,.63],[.062,3.78]],L,negro)
 p.torno([[.062,3.77],[.1,3.79],[.2,3.83],[.215,3.85],[.215,3.87],[0,3.875]],L,negro)
 p.torno([[0,4.13],[.45,4.135],[.462,4.15],[.44,4.175],[.2,4.235],[.05,4.255],[0,4.26]],L,negro)
 if(!lejos){
   for(let k=0;k<4;k++){const a=k*PI/2+PI/4;p.torno([[.009,3.86],[.009,4.14]],6,acero,{x:.2*cos(a),z:.2*sin(a)});p.torno([[0,.028],[.012,.026],[.012,.014]],6,tuerca,{x:.12*cos(a),z:.12*sin(a)})}
   p.caja(.012,.24,.08,negro,{x:.106,y:.35,b:.003})
 }
 return p.geometria('Farola de columna')
}
export function vidrioColumna(){return new Pieza().torno([[.165,3.873],[.165,4.133]],20,[1,1,1,1]).geometria('Vidrio de columna',true)}
// Bola de fundición sobre su peana.
export function esfera(lejos){
 const p=new Pieza(),n=lejos?7:14,r=.235
 p.torno([[.17,0],[.17,.05],[.15,.075],[.11,.09]],lejos?10:24,negro)
 return p.torno(Array.from({length:n+1},(_,i)=>{const a=-1.15+i/n*(PI/2+1.15);return [Math.max(0,r*cos(a)),.27+r*sin(a)]}),lejos?12:28,tinta('#24272a',.42)).geometria('Bola de fundición')
}
// Banco corrido de piedra: losa con canto matado sobre dos apoyos.
export function bancoPiedra(){
 const p=new Pieza(),claro=tinta('#c9c0b0',.8),pie=tinta('#a59b8b',.88)
 p.caja(1.88,.13,.52,claro,{y:.415,b:.014})
 for(const x of [-.66,.66])p.caja(.24,.4,.42,pie,{x,y:.17,b:.01})
 return p.geometria('Banco de piedra')
}
// Maceta grande con un arbusto recortado y unas flores.
export function maceta(barro,lejos){
 const p=new Pieza(),r=random(3119),L=lejos?9:24,tiesto=tinta(barro,.8)
 p.torno([[.2,0],[.235,.44],[.25,.445],[.256,.5],[.25,.53],[.222,.53],[.215,.49]],L,tiesto)
 p.torno([[.217,.5],[0,.505]],L,tinta('#3d2f22',.98))
 // Masa oscura de dentro y hojas sueltas por fuera.
 const y0=.84,R=.245,n=lejos?110:620,talla=lejos?2.1:1
 p.torno(Array.from({length:6},(_,i)=>{const a=-1.4+i/5*2.97;return [Math.max(0,.2*cos(a)),y0+.27*sin(a)]}),lejos?7:12,tinta('#1d2a14',.95))
 const hoja=(o,n,l,w,c)=>{
   const a=r()*2*PI,t=[cos(a)*n[2]-n[0]*n[1]*sin(a),sin(a)*(1-n[1]*n[1]*.6),-cos(a)*n[0]-n[2]*n[1]*sin(a)],m=Math.hypot(...t)||1,u=t.map(v=>v/m)
   const b=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],q=(i,j,k)=>o.map((v,x)=>v+u[x]*i*l+b[x]*j*w+n[x]*k*l)
   const base=p.p.length/3
   for(const v of [q(-.5,0,0),q(0,-.5,.22),q(.5,0,.1),q(0,.5,.22)]){p.p.push(...v);p.n.push(...n);p.c.push(...c)}
   p.i.push(base,base+1,base+2,base,base+2,base+3)
 }
 for(let i=0;i<n;i++){
   const y=1-2*(i+.5)/n,a=i*2.39996,s=Math.sqrt(1-y*y),d=[cos(a)*s,y,sin(a)*s],e=.86+.2*r()
   if(y<-.86)continue
   const f=(.5+.5*Math.max(0,y*.6+.4))*(.75+.5*r())*(e>.98?1.15:.9)
   hoja([d[0]*R*e,y0+d[1]*.31*e,d[2]*R*e],d,(.062+.03*r())*talla,(.034+.012*r())*talla,tinta(r()<.2?'#6f8a3c':'#47652c',.72,f))
 }
 for(let k=0;k<9;k++){
   const y=.1+.8*r(),a=k*2.4+r(),s=Math.sqrt(1-y*y),d=[cos(a)*s,y,sin(a)*s],c=k%3?'#b9405e':'#efe6dc'
   for(let j=0;j<(lejos?2:9);j++)hoja([0,1,2].map(i=>(i===1?y0:0)+d[i]*(i===1?.325:R*1.05)+(r()-.5)*.055),d,.03*talla,.028*talla,tinta(c,.75,.8+.35*r()))
 }
 return p.geometria('Maceta')
}
// Tiesto de barro ancho con una palma de hojas largas.
export function macetaPalma(lejos){
 const p=new Pieza(),r=random(811),L=lejos?9:26,barro=tinta('#a8653f',.85),tronco=tinta('#5f4a35',.95)
 p.torno([[.27,0],[.36,.5],[.375,.505],[.385,.58],[.37,.61],[.335,.61],[.325,.56]],L,barro)
 p.torno([[.33,.57],[0,.575]],L,tinta('#3d2f22',.98));p.torno([[.07,.55],[.055,.8],[.06,1],[0,1.05]],lejos?6:10,tronco)
 const hojas=lejos?9:17,n=lejos?4:9
 for(let i=0;i<hojas;i++){
   const a=i*2.39996,l=.62+.25*r(),sube=.55+.75*(1-i/hojas),c=tinta(i%3?'#4a6b31':'#5f7d3a',.6,.75+.4*r()),eje=t=>[cos(a)*l*t,1+sube*l*t-.95*l*t*t,sin(a)*l*t]
   // Cada hoja: nervio y dos filas de foliolos que se estrechan hacia la punta.
   for(let j=0;j<n;j++)for(const k of [-1,1]){
     const t=.16+.84*j/n,o=eje(t),q=eje(Math.min(1,t+.9/n)),w=.2*Math.sin(Math.min(1,t*1.1+.12)*PI)*(lejos?1.1:1)+.02,base=p.p.length/3
     const f=[(o[0]+q[0])/2-sin(a)*k*w+cos(a)*.07,(o[1]+q[1])/2-.05-.35*w,(o[2]+q[2])/2+cos(a)*k*w+sin(a)*.07]
     for(const v of [o,q,f]){p.p.push(...v);p.n.push(cos(a)*.25,.95,sin(a)*.25);p.c.push(...c)}
     p.i.push(base,base+1,base+2)
   }
 }
 return p.geometria('Maceta con palma')
}
// Las que trae el plan de locales de src/bayer.js dentro de una calle.
export const macetas=(bayer,dentro)=>(bayer?.props??[]).filter(t=>(t.kind==='planter'||t.kind==='potPalm')&&dentro(t.p)).map(({kind,p:[x,z,a],w,name})=>kind==='potPalm'?{tipo:'macetaPalma',p:[x,z],a:-a,quita:.4}:({tipo:['solea','atras','esquina','dispensa'].includes(name)?'macetaNegra':'maceta',p:[x,z],a:-a,e:w/.507,quita:.32}))
// Hoyo del árbol a ras de suelo: pletina de acero y tierra.
export function alcorqueRas(lejos){
 const p=new Pieza(),r=random(733),t=.44,a=tinta('#6d6a62',.7),n=lejos?2:6
 for(const s of [-1,1]){p.caja(2*t+.02,.05,.012,a,{z:s*t,y:.002,b:0});p.caja(.012,.05,2*t+.02,a,{x:s*t,y:.002,b:0})}
 const alto=Array.from({length:n+1},()=>Array.from({length:n+1},()=>.012+.012*r())),tono=alto.map(f=>f.map(()=>tinta('#6d5640',.98,.62+.6*r())))
 const x=i=>-t+2*t*i/n
 for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){p.p.push(x(i),alto[i][j],x(j));p.n.push(0,1,0);p.c.push(...tono[i][j])}
 const base=p.p.length/3-(n+1)**2,v=(i,j)=>base+i*(n+1)+j
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)p.i.push(v(i,j),v(i,j+1),v(i+1,j+1),v(i,j),v(i+1,j+1),v(i+1,j))
 return p.geometria('Alcorque enrasado')
}
// Hoyo redondo a ras de suelo, con pletina y grava oscura.
export function alcorqueRedondo(lejos){
 const p=new Pieza(),L=lejos?12:28
 p.torno([[.66,-.01],[.66,.012],[.63,.014],[.625,.006]],L,tinta('#6d6a62',.7))
 return p.torno([[.63,.006],[.4,.014],[.16,.03],[0,.034]],L,tinta('#5b5a48',.98)).geometria('Alcorque redondo')
}
export const formas={alcorqueRedondo:[()=>alcorqueRedondo(),()=>alcorqueRedondo(true)],globo:[()=>globo(),()=>globo(true)],papelera:[()=>papelera(),()=>papelera(true)],columna:[()=>columna(),()=>columna(true)],esfera:[()=>esfera(),()=>esfera(true)],bancoPiedra:[bancoPiedra],macetaPalma:[()=>macetaPalma(),()=>macetaPalma(true)],maceta:[()=>maceta('#a39c90'),()=>maceta('#a39c90',true)],macetaNegra:[()=>maceta('#2b2f31'),()=>maceta('#2b2f31',true)],alcorqueRas:[()=>alcorqueRas(),()=>alcorqueRas(true)],bolardoNegro:[bolardoNegro],bolardoPiedra:[bolardoPiedra]}
export const vidrios={globo:vidrioGlobo,columna:vidrioColumna}
