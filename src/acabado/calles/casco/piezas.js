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
export const formas={globo:[()=>globo(),()=>globo(true)],papelera:[()=>papelera(),()=>papelera(true)],alcorqueRas:[()=>alcorqueRas(),()=>alcorqueRas(true)],bolardoNegro:[bolardoNegro],bolardoPiedra:[bolardoPiedra]}
export const vidrios={globo:vidrioGlobo}
