import {ferro,jaume,puntaMar,columbretes,columbretesMedio,columbretesMar,vicent,xivert,almenara,almenaraSur,torreblanca,roig,gimenoMar} from './secciones.js'

export function elementos({run,row,place,sign}){
 // Ferrocarril: farolas del lado de las casas. Las dos últimas, por su sombra; las demás siguen el intervalo
 // y dejan libres las puertas.
 for(const z of [1968,1948,1929.5,1908,1890,1868,1846,1828.2,1807.5])place(run(ferro),z,2.98,'lamp')
 row(run(jaume),-1,.55,'lamp',[1972,1938,1893,1846]);row(run(jaume),1,.55,'lamp',[1955,1914]);row(run(jaume),1,.36,'lamp',[1868])
 // Ante los jardines, junto al bordillo: deja libre el paso ante la tapia.
 row(run(columbretes),-1,.2,'lamp',[-585]);row(run(xivert),-1,.24,'lamp',[1940])
 row(run(columbretes),-1,'tapia','lamp',[-812,-777,-742,-706,-655,-620])
 row(run(columbretesMedio),-1,'tapia','lamp',[-525,-500]);row(run(columbretesMar),-1,'tapia','lamp',[-466])
 row(run(vicent),-1,'tapia','lamp',[1970,1938,1907,1876]);row(run(xivert),-1,'tapia','lamp',[1970,1908])
 row(run(almenara),-1,'tapia','lamp',[1890,1848.5,1824]);row(run(almenaraSur),-1,'tapia','lamp',[1950,1924])
 row(run(puntaMar),-1,'tapia','lamp',[-495,-462,-415,-380,-350,-318,-283.2,-255,-232])
 row(run(roig),-1,'tapia','lamp',[-655,-615,-575]);row(run(torreblanca),-1,.5,'lamp',[1970,1950])
 row(run(gimenoMar),-1,.5,'lamp',[-272])
 for(const z of [1829.6,1926.4])for(const k of [-1,1])sign(run(jaume),z+k*3.4,k*5.75,'cross',k<0)
 sign(run(columbretes),-561,3.25,'stop');sign(run(columbretesMedio),-545,1.72,'stop');sign(run(puntaMar),-219.5,2.1,'stop')
}
