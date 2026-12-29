import {dist} from '../geo.js'
import {footprint} from '../ratlla.js'
import {parkedAt} from '../contact.js'
import {lotAngle,lotPoint} from './sections.js'
import {edge,opening,outer} from './curbs.js'
import {storefrontView} from '../shopPaths.js'
import {shoreSites} from './shore.js'
import {medida} from '../calleviva/muebles.js'
import {alumbra} from './postes.js'
import {reparteBasuras} from './basuras.js'
import {anteUna} from './farolas.js'
import {responde} from '../trazado/cinta.js'
import {correPieza,dejoPieza} from './corridos.js'

// Only fixed street furniture enters the solid index. An occupied bay
// remains a car, so it can still be hit and moved in the usual game.
const shape={
 tree:[.27,.27],planter:[.6,.6],lamp:[.17,.17],lantern:[.19,.19],mast:[.26,.26],
 bench:[.56,1.81],stone:[.53,1.68],sphere:[.52,.52],peg:[.124,.124],
 bollard:[.132,.132],litter:[.42,.39],container:[1.14,1.42],
 signal:[.224,.224],sign:[.105,.105],rack:[.069,1.27],panel:[.18,1.35],
 rail:[.073,1.38],recycle:[1.26,1.26],pine:[.55,.55],palm:[.3,.3],
 ...medida
}

export function fixtures(plan,parked,obstacles,reserved,lote){
 const sites=[],stops=[],run=id=>plan.runs.get(id)
 const cabe=responde(()=>{
   const near=parked.filter(({p:[x,z]})=>lote?plan.inside(x,z):x>=-1085&&x<50&&z>-365&&z<186)
   return (x,z,kind,gap)=>{
     const p=[x,z]
     if(reserved(p,gap)||near.some(v=>parkedAt(v,x,z,gap+.08)))return false
     if(sites.some(t=>dist(t.p,p)<t.gap+gap+.195))return false
     return !((kind==='tree'||kind==='container')&&storefrontView(x,z,.77))
   }
 })
 function add(kind,p,a=0,detail){
   const [w,l]=shape[kind],gap=Math.max(w,l)/2
   if(dejoPieza(kind,p,q=>Math.max(...shape[q]??[0])/2+gap+.195))return
   p=correPieza(kind,p)
   if(!cabe(p[0],p[1],kind,gap))return
   const item={kind,p,a,detail,gap}
   sites.push(item)
   obstacles.push({p:footprint([...p,-a],w,l),...lote?{lote,fitting:kind}:{viario:kind}})
   return item
 }
 function place(r,n,d,kind,detail,reverse=false,s=r?.chain(n)){
   if(!r)return
   const a=r.angle(s)+(reverse?Math.PI:0)
   // 'alta': báculo gris de unos nueve metros, con el mismo brazo.
   if(lote&&kind==='lamp')detail=(reverse?1:-1)*Math.sign(d)*(detail==='alta'?2:1)
   if(kind==='bench')detail=Math.sign(d)
   return add(kind,r.at(s,d),a,detail)
 }
 function row(r,k,extra,kind,coords,detail,reverse=false){
   if(!r)return
   // En una acera estrecha la farola va pegada a la tapia, no al bordillo.
   const fuera=s=>{const fondo=outer(r,s,k),libre=fondo-edge(r,s,k);return k*(extra==='tapia'?fondo+Math.max(-.1,.78-libre):edge(r,s,k)+extra)}
   const cortada=s=>opening(r,s,k)||lote&&r.cuts.some(c=>(!c.k||c.k===k)&&Math.abs(s-c.s)<c.width/2+.64)
   for(const n of coords){
     let s=r.chain(n)
     if(cortada(s))continue
     if(kind==='lamp'&&plan.cierres){
       // Delante de una puerta, la farola se corre lo justo a lo largo de su acera.
       // En el sitio nuevo tiene que caber una persona a un lado de la farola.
       const tapa=s=>anteUna(plan.cierres,...r.at(s,fuera(s)))
       const paso=s=>{const d=Math.abs(fuera(s));return Math.max(outer(r,s,k)-d,d-edge(r,s,k))>=.76}
       if(tapa(s))for(let t=.4;t<6;t+=.4){
         const q=[s+t,s-t].find(q=>q>0&&q<r.length&&!cortada(q)&&!tapa(q)&&paso(q))
         if(q){s=q;break}
       }
     }
     place(r,n,fuera(s),kind,detail,reverse,s)
   }
 }
 const sign=(r,n,d,detail,reverse=false)=>place(r,n,d,'sign',detail,reverse)
 function light(r,n,k,group,arms,side=r?.w/2+.63){
   if(!r)return
   const s=r.chain(n),a=r.angle(s)+(k<0?Math.PI:0)
   const p=r.at(s)
   stops.push({group,p,a})
   add('signal',r.at(s,k*side),a,{group,arms})
 }
 return {sites,stops,add,place,row,sign,light,run}
}

export function fittings(plan,parked,obstacles,reserved,torreon,cortePlan){
 const {sites,stops,add,place,row,sign,light,run}=fixtures(plan,parked,obstacles,reserved)
 // 1. Sant Tomàs: island at les Creus, pedestals, signs and parking.
 const north=run(97410879),south=run(23911143),dolors=run(23976870)
 sign(north,-335.42,3.8,'cross')
 sign(north,-284.39,-3.88,'cross',true)
 sign(north,-261.31,3.91,'cross')
 sign(south,-126.09,3.87,'cross')
 sign(south,-132.24,-3.83,'cross',true)
 sign(south,-72.47,3.9,'cross')
 sign(north,-338.01,-5.68,'bus',true)
 // Pasado el Trinquet, a los lados del paso de peatones. En la vista de noviembre de
 // 2024 hay otra más, que aquí caería en la boca de la calle.
 row(north,1,.48,'peg',[-329.7,-334.7])
 row(south,1,.49,'bollard',[-232.59,-231.18,-229.77,-228.36,-226.95])
 if(south){
   for(const z of [-240.4,-238.11,-235.81,-233.5])place(south,z,-3.47,'peg')
   add('panel',[-978.53,-244.17],.124,'centre')
 }
 sign(dolors,-224.48,1.94,'access')
 add('sign',[-987.27,-115.14],-1.49,'closed')
 add('sign',[-976.65,-133.52],1.66,'closed')
 add('sign',[-959.64,-324.01],1.54,'access')
 add('sign',[-983.67,-21.58],1.66,'closed')
 // 2. Els Dolors is a flush street. Leave the approaches to the plaza
 // and the driveways open. Avoid duplicating the balls in the old plaza.
 row(dolors,1,.23,'bollard',[-108,-105.9,-103.8,-101.7,-95.4,-93.3,-91.2,-89.1,-87,-81.4,-79.3,-77.2,-75.1,-69.4,-67.3,-65.2,-63.1,-61,-55.04,-52.94,-50.84,-48.74,-46.64,-29.4,-27.3,-25.2,-23.1,-18.54,-16.44,-14.34,-10.04,-7.94,-5.84])
 row(dolors,-1,.59,'lantern',[-212.1,-191.2,-164.6,-138.8,-105.4,-84.9,-63.6,-42,-13.21])
 row(dolors,-1,.59,'tree',[-204.4,-189.53,-109.6,-91.13,-71.24,-54.4,-23.8,-7.4],'small')
 row(dolors,1,.81,'stone',[-150.3,-138.3])
 row(dolors,1,.67,'tree',[-160.1,-145.1,-132.6])
 row(run(23957512),1,.34,'bollard',[-968,-965.3,-962.6,-959.9,-957.2,-923.14,-920.44,-917.74,-915.04])
 row(run(23957512),-1,.55,'lantern',[-979,-950.6,-912,-893.9,-864.3])
 row(run(23970225),-1,.58,'lantern',[-1036,-1018,-996])
 row(run(23970225),-1,.58,'tree',[-1075.5,-1069.8],'plane')
 row(run(23970225),1,.38,'bollard',[-1075.8,-1071.2])
 row(run(23970225),1,.38,'bollard',[-1045.4,-1042.8,-1040.2,-1037.6,-1025,-1022.4,-1019.8,-1016.27,-1004.2,-1001.6,-999,-996.4,-993.8])
 row(dolors,-1,.27,'bollard',[-106.7,-103.7,-100.7,-97.7,-94.7,-86.8,-83.8,-80.8,-77.8,-68.3,-65.3,-62.3,-59.3,-51.8,-48.8,-45.8,-29.4,-26.4,-20.4,-17.4,-14.4,-11.4])
 row(dolors,-1,.74,'bench',[-97.21,-57.42,-20.67])
 sign(dolors,-124.48,-2.16,'closed',true)
 sign(dolors,-38.16,-2.16,'closed',true)
 sign(run(23957512),-977.69,2.21,'access')
 // 3. Station. Tall, double-headed masts between parallel and angled bays.
 const station=run(105892228),peris=run(24806992)
 if(plan.island){
   // The entire raised planting bed is already solid. Use the mapped
   // lamp position inside it, without a second overlapping collider.
   sites.push({kind:'mast',p:[-824.5,-180.2],a:.02,gap:.13,detail:'station'})
   add('sign',[-816.34,-165.96],.14,'triangle')
   add('sign',[-811.25,-173.64],-1.05,'triangle')
 }
 sign(run(586081313),-129.9,2.28,'cross')
 sign(run(23920891),-137.41,2.21,'cross')
 add('sign',[-857.65,-125.92],-1.474,'access')
 row(run(586081313),1,.55,'rail',[-118.87,-117.37,-115.87,-114.37,-112.87])
 row(run(586081313),1,.52,'lamp',[-117.96,-92.31,-76.2])
 row(run(586081313),1,1.14,'tree',[-113.4,-101.3,-88.1,-78.82])
 row(run(23920891),1,1.01,'lamp',[-168.1,-143.5])
 row(run(24011190),1,.65,'lamp',[-49.2,-24.28])
 row(station,-1,.67,'mast',[-135.61,-97.96])
 row(station,1,.63,'lamp',[-115.7,-139.82])
 row(peris,1,.48,'mast',[-47.54,-26.91])
 row(run(246433481),1,.74,'mast',[-41.28,-17.37])
 sign(station,-145.13,3.65,'cross')
 sign(peris,-60.46,6.82,'parking')
 row(run(69908686),1,.54,'lamp',[-157.3,-124.57,-108.57])
 for(const p of [[-841.1,-156.94],[-836.71,-157.03],[-809.92,-137.66],[-805.85,-139.72],
   [-797.52,-118.97],[-793.22,-124.87],[-789.52,-109.09],[-784.38,-103.96],
   [-841.12,-67.28],[-837.14,-71.09],[-837.69,-53.62],[-831.31,-55.72],[-832.84,-50.82],
   [-842.32,-49.61],[-830.74,-45.04],[-835.65,-46.66]]){
   add('tree',p,p[0]*.1,'plane')
 }
 row(run(23957917),1,.61,'lamp',[-80.74,-57.64,-30.12,-6.5],-2)
 row(run(23957917),1,.85,'tree',[-84.4,-64.23,-48.92,-37.72,-21.81,-12.1])
 // 4. Sports centre. Keep trunks outside the cycle track.
 const upper=run(297971729),lower=run(224867485),ocean=run(24003243),tram=run(24003378)
 // The existing planes and lanterns in aquatic already run to the end
 // of the municipal hedge. Keep a clear strip behind them and the racks.
 row(upper,-1,.47,'lamp',[-751.13,-580.1,-554.22,-529.68,-502.66,-477.84])
 row(upper,-1,.7,'tree',[-581.7,-570.1,-550.05,-532.01,-506.4,-483.1])
 row(upper,-1,.42,'litter',[-741.36,-686.95,-646.6,-565.59,-468.42])
 row(upper,-1,.68,'bench',[-734.32,-712.74,-698.02,-571.98,-490.13])
 row(upper,-1,.46,'rack',[-644.51,-642.65,-640.79])
 for(const n of [-742.5,-679.55,-620.53,-554.37,-468.04])sign(upper,n,1.98,'cross')
 sign(ocean,-84.91,2.24,'stop')
 sign(tram,-75.45,2.81,'left')
 sign(tram,-71.8,-2.83,'end',true)
 sign(tram,-69.97,-2.83,'slow',true)
 sign(ocean,-85.08,-2.18,'closed',true)
 row(ocean,-1,.51,'lamp',[-91.6,-111.1,-142.86,-167.1])
 row(tram,1,.61,'lamp',[-64.25,-40.32,-14.74])
 row(run(24002847),-1,.47,'lamp',[-98.6,-122.58,-146.78,-166.26])
 row(run(24003242),1,.17,'lamp',[-614.1,-591.83])
 row(run(24003242),-1,.24,'lamp',[-569.93,-547.6])
 // 5. Gran Avinguda. Two approaches on the avenue and the one from la Corte.
 const northArm=run(467794284),southArm=run(467794281),bus=run(467794289)
 light(southArm,-55.9,1,'avenue',[2.33,5.63])
 light(northArm,-83.7,-1,'avenue',[2.33,5.63])
 light(lower,-445.85,1,'torre',[])
 // En la calle comparte poste con el STOP, en la esquina norte (nov 2024).
 // En la sur cortaba el giro verde del carril bici.
 sign(lower,-439.77,2.03,'closed',true)
 sign(lower,-439.25,2.03,'stop')
 sign(southArm,-53.97,5.58,'stop')
 sign(northArm,-86.05,-5.58,'stop',true)
 sign(bus,-167.87,-5.87,'bus',true)
 row(bus,1,.57,'mast',[-174.26,-149.16,-125.32,-108.38])
 row(southArm,1,.56,'mast',[-47.28,-30.22])
 row(southArm,1,.47,'bollard',[-52.42,-50.73,-49.04,-45.66,-43.97,-42.28],'stone')
 row(southArm,-1,.73,'tree',[-54.71,-43.66,-33.5])
 row(northArm,1,.67,'tree',[-84.52,-93.68])
 row(run(468909405),1,.65,'lamp',[-14.28])
 // 6. Flush cycle lane, separated by two white lines, trees on the wide walk.
 row(lower,-1,.62,'lamp',[-438.71,-416.18,-391.32,-365.79,-340.47,-316.27,-292.19,-267.54,-243.78,-220.43,-197.38])
 row(lower,-1,.71,'tree',[-437.16,-422.24,-414.28,-400.28,-388.92,-362.69,-351.3,-338.69,-325.53,-314.4,-301.32,-288.73,-276.92,-264.43,-250.5,-240.71,-226.87,-213.24,-202.62,-192.59])
 row(lower,-1,.5,'litter',[-435.75,-404.03,-334.66,-281.74,-217.11,-194.55])
 row(lower,-1,.76,'bench',[-433.2,-410.94,-276.15,-222.12])
 row(lower,-1,.81,'container',[-323.5,-321.86,-320.22,-318.58])
 for(const n of [-365.41,-269.61,-185.91])sign(lower,n,2.11,'cross')
 // 7. Bus stop, service accesses and the paired rows along the final walk.
 const corte=run(169409381),walk=run(23921073)
 sign(corte,-45.48,4.32,'cross')
 sign(corte,-66.8,4.12,'bus')
 sign(run(24034632),-177.21,-1.81,'closed',true)
 sign(run(24019596),-177.62,-1.85,'access',true)
 if(run(1075174454)){
   add('sign',lotPoint(15.71,-11.93),lotAngle+Math.PI,'closed')
   sign(corte,-134.32,-3.45,'parking')
   for(const k of [-1,1]){
     for(const u of [-12.51,-5.33,2.03,9.21])add('tree',lotPoint(u,1.12*k),lotAngle,'small')
     for(const u of [-10.2,-7.86,-2.85,-.54,4.31,6.78,11.67,14.01])add('bollard',lotPoint(u,1.28*k),lotAngle)
   }
 }
 row(corte,1,.57,'lamp',[-32.08,-69.49,-93.47,-119.55,-143.1,-167.01])
 row(corte,-1,.83,'tree',[-70.9,-79.3,-92.06,-102.3,-116.1,-124.1,-146.88,-162.12,-174.36])
 for(const z of [-90.8,-92.49,-94.18])place(corte,z,2.52,'container')
 if(walk){
   for(const d of [-3.04,-1.01,1.01,3.04])place(walk,-174.64,d,'sphere')
   for(const k of [-1,1]){
     for(let i=0;i<21;i++){
       const n=-168.1+i*6.86
       place(walk,n,k*2.99,'tree','plane')
       if(i%3===0)place(walk,n+3.46,k*2.94,'lantern')
       else if(i%3===1)place(walk,n+3.22,k*2.94,'bench')
     }
     place(walk,k===1?-159.2:-49.7,k*2.78,'litter')
   }
 }
 alumbra({add,run},'a')
 reparteBasuras(add,'base')
 plan.sites=sites
 shoreSites(plan,torreon,cortePlan,add)
 plan.stops=stops
}
