import {ferro,severo,puntaOeste,punta,gimeno,gimenoHotel,gimenoMar,jaumeNorte,jaumeSur,losa,losaSur,santRoc,almenara,
 llegaEste,saleEste,norteSube,surSube} from './secciones.js'

export function elementos({run,row,place,sign}){
 // Gimeno Tomás: pinar del aparcamiento, palmeras del hotel y farolas.
 const g=run(gimeno),h=run(gimenoHotel),m=run(gimenoMar)
 for(const x of [-699,-690,-681,-671,-662,-651,-642,-633,-621,-612])place(g,x,-4.4,'pine',7.5+Math.sin(x))
 row(g,1,'tapia','lamp',[-706,-672,-634,-608])
 row(h,1,.55,'lamp',[-575,-546.5,-515,-490])
 for(const x of [-595,-586,-577])place(h,x,-6.4,'pine',7.5+Math.sin(x))
 row(m,-1,.5,'lamp',[-272,-306,-333,-378]);row(m,1,'tapia','lamp',[-254,-290,-325,-362])
 for(const x of [-384,-385.7,-387.4])place(m,x,2.55,'container')
 // Gran Avinguda y glorieta.
 row(run(jaumeNorte),-1,.62,'lamp',[1650,1630]);row(run(jaumeNorte),1,.62,'lamp',[1657,1624])
 row(run(jaumeNorte),1,.62,'tree',[1647,1636],'small')
 row(run(jaumeSur),-1,.6,'lamp',[1781,1738]);row(run(jaumeSur),1,'tapia','lamp',[1760,1739])
 for(const x of [-409.5,-416.5,-427,-434])place(run(llegaEste),x,2.75,'tree','small')
 row(run(llegaEste),1,'tapia','lamp',[-420.5]);row(run(saleEste),1,'tapia','lamp',[-431,-416])
 place(run(norteSube),1676.5,4.1,'tree','small')
 // Almenara, la Punta, Severo Ochoa y la losa.
 row(run(almenara),-1,.55,'lamp',[1790,1762,1735])
 row(run(severo),-1,'tapia','lamp',[1712,1686,1660,1634])
 row(run(punta),-1,'tapia','lamp',[-535,-565,-595,-625,-655]);row(run(puntaOeste),1,'tapia','lamp',[-778,-756])
 row(run(santRoc),1,'tapia','lamp',[-310,-340,-368])
 place(run(losa),1648.5,-2.9,'lamp');place(run(losaSur),1697,-2.8,'lamp')
 // Ferrocarril: farolas del lado de las casas, por su sombra en la ortofoto. Van
 // junto a la calzada para no tocar las tapias, que aquí no dejan acera.
 for(const z of [1788.3,1769,1749.3,1729.7])place(run(ferro),z,2.98,'lamp')
 for(const k of [-1,1]){
   sign(run(jaumeNorte),1663.6-k*3.4,-k*5.75,'cross',k>0)
 }
 sign(run(gimenoHotel),-552.8,4.35,'cross');sign(run(severo),1612.5,3.45,'stop');sign(run(puntaOeste),-749,3.2,'stop')
}
