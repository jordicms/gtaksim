// Sheet layout shared by the shell worker and the painter.
export const pieces=[
 'vidrio','media','carbon','cerrada','nogal','galeria','lacado','sol',
 'mallorquina','arco','portal','vitrinas','persiana','forja','reja','barras',
 'baranda','mate','azulejo','ladrillo','ojo','calado','celosia','bosque',
 'toldo','sillar','piedra','lamas','liston','tijera','remate','tejas'
]
// Infrequent inscriptions and short tile repeats share the same 2K sheet.
// Rectangles are left, top, width, height inside their 256 px cell.
// The remaining three quarters of these small repeat patterns carry
// less frequent details. Both the worker and the painter use this layout.
export const extras={
 celosia:['travertino','roseton','lazada'],
 mate:['crema','laja','rodeno'],
 ojo:['mallorquin','gozne','talla'],
 piedra:['mamposteria','pelado','pintada'],
 sillar:['lavanda','portada','feston'],
 barras:['madera','escocia','galon']
}
export const inserts={
 vitrinas:['vitrinas',6,6,115,244],luna:['vitrinas',134,6,116,244],
 baranda:['baranda',6,6,244,116],policia:['baranda',6,130,244,54],anden:['baranda',6,193,244,57],
 remate:['remate',6,6,121,119],trama:['remate',133,6,117,119],
 garamar:['remate',6,135,34,114],sunna:['remate',50,136,135,46],pizarra:['remate',50,192,198,58],
 jaspe:['remate',194,136,55,47],
 tejas:['tejas',6,6,244,113],mare:['tejas',6,133,117,43],tren:['tejas',6,183,152,30],
 artalia:['tejas',7,218,101,32],lona:['tejas',117,219,38.75,12],rayas:['tejas',117,240,38.75,12],ernesto:['tejas',133,131,117,47],alarma:['tejas',169,187,78,62],
 lamas:['lamas',6,6,47,244],medioPunto:['lamas',63,6,187,244],
 liston:['liston',6,6,244,48],peces:['liston',7,65,161,139],
 diente:['liston',6,212,162,38],cuadro:['liston',177,65,73,71],
 cortina:['liston',177,146,73,104],
 toldo:['toldo',6,6,244,38],mural:['toldo',5,52,124,134],
 mascara:['toldo',136,52,112,134],floron:['toldo',5,192,109,58],
 balaustre:['toldo',123,193,68,57],rombos:['toldo',199,192,52,58],
 bosque:['bosque',6,6,160,244],canada:['bosque',175,6,75,244],
 azulejo:['azulejo',6,6,119,66],alicatado:['azulejo',6,80,119,47],flor:['azulejo',134,6,116,116],
 letras:['azulejo',6,142,244,56],cuatro:['azulejo',6,208,38,38],
 chapa:['azulejo',57,209,40,39],rejilla:['azulejo',105,207,42,42],
 manduca:['azulejo',154,207,96,19],pizza:['azulejo',154,230,96,19]
}
for(const [slot,names] of Object.entries(extras)){
 for(const [j,key] of [slot,...names].entries())
   inserts[key]=[slot,j%2?134:6,j>=2?134:6,116,116]
}
export function tile(surface,name,a,b,c,d,shade='#ffffff',crop){
 if(name==='chapaVertical')return tile(surface,'persiana',b,c,d,a,shade,[.048,.119,.951,.985])
 if(name==='vertical')return tile(surface,'ladrillo',b,c,d,a,shade)
 const [slot,left,top,w,h]=inserts[name]||[name,6,6,244,244]
 const i=pieces.indexOf(slot)
 if(i<0)throw Error('Pieza desconocida '+name)
 const x0=(i%8*256+left)/2048,y0=1-(Math.floor(i/8)*256+top+h)/1024
 const x=crop?x0+w*crop[0]/2048:x0,y=crop?y0+h*crop[1]/1024:y0
 const u=x0+(crop?crop[2]:1)*w/2048,v=y0+(crop?crop[3]:1)*h/1024
 // A hip with a single apex only uses the triangular cut of the tile.
 if(d===null)return surface.tri(a,b,c,shade,[[x,y],[u,y],[(x+u)*.5,v]])
 surface.tri(a,b,c,shade,[[x,y],[u,y],[u,v]])
 surface.tri(a,c,d,shade,[[x,y],[u,v],[x,v]])
}
