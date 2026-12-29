import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,reparte} from '../trazos.js'
import {dibujaGlorietas,dibujaIsletas} from '../glorieta.js'
import * as v from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const en=([x,z])=>[x,view.height(x,z)+.012,z]
 for(const p of v.cunas)for(let i=1;i<p.length-1;i++)view.asphalt.tri(en(p[0]),en(p[i]),en(p[i+1]),'#ffffff')
 dibujaGlorietas(v.glorietas,view);dibujaIsletas(v.isletas,view)
 const {alto,rumbo,barra,banda}=trazos(view)
 // Gran Avinguda: la raya de las filas de coches a los dos lados, también donde están vacías.
 for(const [id,a,b]of reparte(view.viario,v.jaumes,2335,2545))for(const k of [-1,1])banda(id,k,a,b)
 alto(v.senia,-138,-3.6,3.6);alto(v.sigaleroMar,-227,-3.6,3.6);alto(v.senia,-206,-3.4,3.4);alto(v.sigaleroCarriles,-719,-3.4,2.4)
 alto(v.quevedo,-650.5,-2.4,2.6);alto(v.viver,-779.4,-2.4,2.8);alto(v.espada,2095,-2.8,2.8);alto(v.mechain,-1018,-3,2.4)
 // Enric Valor y el Mas dels Andreus salen a Florida.
 alto(v.enric,-519,-3.4,3.2);barra(v.andreus,-499,-1.9,1.9)
 // Resaltos del camí del Cigaler, a los dos lados del paso de la vía.
 for(const x of [-962.6,-1010])for(const d of [0,1.5])barra(v.cigaler,x-d,-2.4,3,.45)
 for(const x of [-60,-150])rumbo(v.sigaleroMar,x,0)
 for(const x of [-540,-330,-250])rumbo(v.senia,x,0)
 for(const x of [-708,-714])rumbo(v.sigaleroCarriles,x,.8)
 rumbo(v.florida,2690,0);rumbo(v.palmeral,2100,0);rumbo(v.palmeral,2240,0);rumbo(v.palmeral,2580,0)
}
