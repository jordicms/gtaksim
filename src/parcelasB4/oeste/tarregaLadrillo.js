import {pane} from '../../parcelasB3/casas.js'
import {door,chalk} from '../casas.js'
import {aboveShop,hidden,mouth,storied} from './piezas.js'

// Querol 48 / Tárrega. The restaurant is catalogued on the OUTER face
// of the metre-wide BU that wraps the corner. Leave its panel and edge
// index alone. The three storeys above use the same outer line.
const brick='#8b5644',cream='#ece2cf',ground='#c79a73',brown='#54413a',stone='#8f8a86'
const step=3.171,h=4*step,at=[-874.2,214.2]
const awn=(t,w,lo,hi)=>[t,w,.594,'#9b8158',lo,hi,5]
const belts=w=>[1,2,3].map(n=>[.5,w,n*step-.147,.394,cream])
const skin={tone:brick,trim:cream,finish:'ladrillo',plain:true,commonFloors:true,align:at,storeys:[4,h],belt:null,
 cap:['ático',0,.873,brick]}
const w=(t,width=1.142,m='media')=>pane(t,width,m,.943,2.371,brown)
const querol={...skin,
 rows:[[w(.236),w(.352,.713),w(.468,1.914),w(.632,1.064,'persiana'),w(.764),w(.899)],
   [w(.236,1.142,'persiana'),w(.352,.713),w(.468,1.914),w(.632),w(.764,1.142,'persiana'),w(.899,1.142,'persiana')],
   [w(.236),w(.352,.713),w(.468,1.914),w(.632),w(.764),w(.899)]],
 loggias:[{t:.093,w:3.057,d:.892,wall:.081,guard:1.017,kind:'ladrillo',rail:brick,lining:brick,inside:'#d8c5ae',
   relative:true,slots:[[.5,1.963,.073,2.261,'cerrada',brown]]}],
 patches:belts(21.146),shades:[awn(.764,1.304,2,3),awn(.899,1.304,2,3),awn(.236,1.297,1,3)],
}
const corner={...skin,rows:[[w(.5,1.373)],[w(.5,1.373,'persiana')],[w(.5,1.373)]],
 ground:[pane(.5,2.104,'media',.794,2.186,chalk,'#f3f0e8')],patches:[...belts(3.466),[.5,3.466,0,step-.152,ground]],
 shades:[awn(.5,1.517,2,3)]}
const drop=[-0.288,-0.512,-0.933]
const front=storied({...skin,lower:'#b18a68',
 ground:[pane(.052,1.473,'media',.794,2.186,chalk,'#f3f0e8'),pane(.121,.892,null,.06,2.293,'#eeece5'),
   door(.243,1.147,brown,'portal',2.503),mouth(.341,2.416,'#85807a',2.547),door(.497,1.126,brown,'portal',2.503),
   mouth(.613,2.402,'#9b958d',2.547),mouth(.728,2.386,'#85807a',2.547),pane(.9,3.542,'vitrinas',.234,2.561,'#5f5a57')],
 recesses:[[1,.142,ground],[2,.893,stone],[3,.161,ground],[4,.893,stone],[5,.161,ground],[6,.161,ground]],
 rows:[[w(.047),pane(.112,.917,'lamas',.943,2.371,'#d2d0c9'),w(.163),w(.223),w(.44),w(.496),w(.712),w(.766,.846)],
   [w(.047,1.142,'persiana'),w(.112,.917),w(.163,1.142,'persiana'),w(.223),w(.44),w(.496,1.142,'persiana'),w(.712),w(.766,.846)],
   [w(.047),w(.112,.917),w(.163),w(.223,1.142,'persiana'),w(.44,1.142,'persiana'),w(.496),w(.712),w(.766,.846)]],
 loggias:[.298,.371,.572,.645,.852,.944].map(t=>({t,w:1.934,d:.894,wall:.081,guard:1.017,kind:'ladrillo',rail:brick,
   lining:brick,inside:'#d8c5ae',relative:true,slots:[[.48,1.283,.073,2.261,'cerrada',brown]]})),
 patches:[...belts(29.294),...[.243,.497].flatMap((t,j)=>[-1,1].map(s=>[t+s*.0236,.219,.06+drop[j],2.482,stone,'sillar'])),
   ...[.243,.497].map((t,j)=>[t,1.614,2.514+drop[j],.231,stone,'sillar'])],
 shades:[awn(.163,1.297,1,3),awn(.298,1.893,2,2),awn(.645,1.893,1,1),awn(.852,1.893,3,3)],
 ledges:[[.9,3.963,2.594+drop[2],.147,.171,'#6b635d']]})

export const tarregaLadrillo=[
 [18842,5,'-876.3,209.8/-873.8,188.8/2','45ag',aboveShop(querol,3.171,21.15,3.171)],
 [18842,4,'-874,212.4/-876.3,209.8/2','F5318',corner],
 [18842,3,'-844.7,212.6/-874,212.4/2','45ba',front],
 [18842,8,'-873.6,188.5/-872.8,188.6/2','F5318',{...skin,ground:[]}],
 [18843,0,'-844.4,211.6/-859,211.5/4','F5318',hidden],
 [18843,1,'-859,211.5/-873.6,211.4/4','F5318',hidden],
 [18843,2,'-873.6,211.4/-875.3,209.5/4','F5318',hidden],
 [18843,3,'-875.3,209.5/-872.8,188.6/4','F5318',hidden]
]
