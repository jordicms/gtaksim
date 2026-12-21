import {pane} from '../../parcelasB3/casas.js'
import {house,door,rail,chalk,iron} from '../casas.js'
import {edges,flight,floors} from './piezas.js'

// Even numbers of Querol, from 44 to the corner with Tárrega. The one
// metre BU in front of 46 and 46B is the projecting part of the upper
// floors. It never comes down to the pavement.
const cream='#ead9ae',earth='#b49680',red='#8f5c59',grey='#77757b',timber='#4b352a'
const at44=[-883.1,189.5],at46=[-883.7,195.2],corner=[-884.7,204]
const s44=3.214,s46=3.226,s46b=3.247

const no44={tone:cream,trim:'#efe6cd',plain:false,teja:true,eave:.274,
 ground:[pane(.351,2.234,'chapaVertical',.06,2.493,timber,iron),
   pane(.847,.824,'barras',.06,2.387,'#8e9290')],
 recesses:[[0,.187,'#8f7a60'],[1,.139,'#cdb98d']],
 dado:['#c3ae86',.548],
 bays:[[0,0,{tone:cream}],[.041,.618,{tone:cream,trim:'#f3ecd9',
   upper:[pane(.5,3.249,'galeria',.947,2.516,'#c6c9c8')],
   ledges:[1,2].map(n=>[.5,3.302,n*s44+.893,.055,.064,chalk])}],[.944,0,{tone:cream}]]}

const no46={tone:earth,trim:'#c8b49f',
 ground:[pane(.412,2.978,'chapaVertical',.06,2.247,chalk),pane(.412,2.978,'barras',2.247,2.753,'#3c3a38')],
 recesses:[[0,.141,'#9c8069']],dado:['#aaa49d',.71,'laja']}
const portal46={tone:earth,trim:'#c8b49f',ground:[door(.531,1.081,chalk,'portal',2.437)],
 recesses:[[0,.693,'#b7a089']],dado:['#aaa49d',.71,'laja'],
 patches:[[.105,.176,.06,2.49,'#8b8782','sillar'],[.956,.139,.06,2.49,'#8b8782','sillar'],[.5,1.641,2.49,.217,'#8b8782','sillar']]}
const units=[.252,.748]
const flight46={tone:earth,trim:'#c8b49f',plain:false,teja:true,eave:.197,
 loggias:units.map(t=>({from:0,to:1,t,w:1.782,d:.921,wall:.086,guard:.917,kind:'balaustre',rail:chalk,
   lining:earth,inside:'#c5b29f',relative:true,slots:[[.5,1.452,.057,2.237,'persiana','#e6e0d4']]})),
 patches:units.map(t=>[t,1.784,s46-.337,.42,earth])}

const belts=w=>[[.5,w,-.013,.324,grey],[.5,w,s46b-.183,.342,grey]]
const no46b={tone:red,trim:grey,surround:grey,frame:grey,dado:['#2f3035',1.022,'laja']}
const lintel=w=>[[.5,w,s46b-.352,.164,.243,chalk]]
const portal46b={...no46b,ground:[door(.5,.914,iron,'forja',2.381)],recesses:[[0,.541,'#7b3d40']],
 ledges:lintel(1.496)}
const querol46b={...no46b,ground:[pane(.262,.814,'media',1.774,2.408,iron,'barras'),pane(.718,.804,'media',1.774,2.408,iron,'barras')],
 upper:[pane(.81,.934,'media',.105,2.374),pane(.287,1.115,'cerrada',.928,2.374)],
 rails:[rail(.81,1.424,.487,iron,'barras')],ledges:lintel(4.837),
 patches:[[.5,4.836,s46b-.183,.342,grey],[.5,4.836,s46b*2-.183,.342,grey]]}
const step46b={...no46b,upper:[pane(.5,.843,'media',.105,2.374)],rails:[rail(.5,1.081,.489,iron,'barras')]}
const tarrega46b={...no46b,ground:[door(.462,2.683,'#e9e5dc','seccional',2.557)],
 recesses:[[0,.204,'#6e3336']],upper:[pane(.323,1.264,'persiana',.904,2.369,chalk)],
 ledges:lintel(3.987),patches:[[.5,3.987,s46b-.183,.342,grey],[.5,3.987,s46b*2-.183,.342,grey]]}
const window46b=(w,n=2)=>({tone:red,trim:grey,plain:true,
 ...floors(...Array.from({length:n},(_,j)=>pane((j+.5)/n,w/n-.071,'persiana',.518,2.571,'#f0ede5'))),
 rails:[rail(.5,w-.023,.247,iron,'barras',0,1)],guard:1.016,patches:belts(w-.006),slab:grey})
const screened={...window46b(3.226,3),...floors(...[.168,.5,.832].map((t,j)=>pane(t,1.017,j===1?'media':'persiana',.518,2.571,'#f0ede5')))}

export const querolMar=[
 [18932,0,'-885.9,191.2/-885.5,186.7/3','45ab',house([5,0,-885.9,191.2,2,-882.9,187],cream,[3,3*s44],at44)],
 [18932,3,'-882.9,187.6/-883.3,191.5/3','45ab',no44],
 [18935,0,'-884,197.8/-884.2,199.1/3','45ac',house([18,0,-884,197.8,9,-894.5,190.2],earth,[3,3*s46],at46)],
 [18935,16,'-883.3,191.5/-883.5,193.2/3','45ac',portal46],
 [18935,17,'-883.5,193.2/-884,197.8/3','45ac',no46],
 [18937,0,'-883.5,193.2/-882.5,193.3/1','45ac',flight([4,0,-883.5,193.2,2,-883,197.9],earth,2,s46,at46,3)],
 [18937,1,'-882.5,193.3/-883,197.9/1','45ac',flight46],
 ...edges([
 [18940,4,'-884.2,199.1/-884.3,200.2/3','45ad',{...no46b,ledges:lintel(1.099)}],
 [18940,5,'-884.3,200.2/-884.4,201.7/3','45ad',{...portal46b,...Object.fromEntries(Object.entries(step46b).filter(([k])=>['upper','rails'].includes(k)))}],
 [18940,6,'-884.4,201.7/-885,206.5/3','45ad',querol46b],
 [18940,7,'-885,206.5/-885.3,209.3/3','45af',{...no46b,groundOnly:true,ledges:lintel(2.817)}],
 [18940,8,'-885.3,209.3/-887.1,211/3','45af',{...no46b,groundOnly:true,ground:[pane(.5,1.064,'media',1.741,2.392,iron,'barras')],ledges:lintel(2.481)}],
 [18940,10,'-887.6,211/-891.6,211/3','45af',tarrega46b]],corner,[3,3*s46b]),
 [18938,0,'-885,206.5/-884.1,206.6/1','45af',{...flight([8,0,-885,206.5,4,-887.6,211.9],red,2,s46b,corner,6),...window46b(.914,1)}],
 [18938,1,'-884.1,206.6/-884.4,209.7/1','45af',screened],
 [18938,2,'-884.4,209.7/-886.8,211.9/1','45af',window46b(3.258,3)],
 [18938,3,'-886.8,211.9/-887.6,211.9/1','45af',window46b(.804,1)]
]
