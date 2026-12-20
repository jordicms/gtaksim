import catalog from '../data/locales.json' with {type:'json'}
import {dist} from './geo.js'
import {centreFinish} from './centreFinish.js'
import {bayerFinish} from './bayerFinish.js'
import {tomasFinish} from './tomasFinish.js'
import {frontages} from './fronts.js'
import {stalls,shopMap} from './shopStands.js'
import {artwork,catalogueStyles,upperShops,eurosolShops,plazaPanels} from './shopStyle.js'
export {catalog}

// Convert metre offsets along a cadastral edge into offsets increasing to
// the right as seen from the pavement. The recipe is shared by the worker,
// the standalone build and the server-side detail baker.
export function retailBlocks(map,solid,labels=[]){
 map=shopMap(map)
 const fronts=frontages(map,solid,labels)
 const buildings=map.buildings.concat(stalls)
 function attach(wall,style,corner=false){
   const [bi,i,side,lo,hi,reach]=wall
   const b=buildings[bi]
   const a=b.p[i],end=b.p[(i+1)%b.p.length],len=dist(a,end)
   if(!fronts.has(b))fronts.set(b,{})
   const faces=fronts.get(b)
   if(!faces[i])faces[i]={kind:a[0]< -640?'lane':'seaside',side,reach,seed:Math.round(Math.abs(a[0]*73+a[1]*13))}
   const face=faces[i]
   // A diagonal shopfront has no parallel lane. Bridge the space between
   // the two straight pavements without inventing a street assignment.
   if(!corner&&['san-miguel-e-hijos','autoescola-el-desert','petinats-piluka','nieves','lacolada'].includes(style.id))face.curb??=5.28
   // The other end of the block already carries the finish of Nou Café.
   if(style.id==='lacolada')face.balusters=true
   // A diagonal door is too short or too oblique to project onto the
   // centre line. Keep it on the street of its numbered shop window.
   if(!corner&&(style.id==='salvador-anticuarios'||style.id==='siomara-carrer-de-sant-a')){
     const street=faces[style.id==='salvador-anticuarios'?3:10]
     if(street?.way!=null){
       face.way=street.way
       face.kind=street.kind
       face.curb=style.id==='salvador-anticuarios'?1.09:2.41
     }
   }
   // The pool and the bar look into a single courtyard. Keep the two
   // doors and the pavilion on Torre Sant Vicent in the street index.
   // Their paving follows the fence and visor, not the wall normals.
   if(bi===21066||bi===21068&&i<=14){
     face.way=297971729
     face.curb=0
   }
   if(!corner){
     // The club and the bakery have their own paving on the seafront.
     if(['caravanas-tauro','mas-dels-frares','gorilla-box-benicassim','forn-garcia'].includes(style.id))face.curb=0
     if(style.id==='caravanas-tauro')face.way=224867479
     if(style.id==='mas-dels-frares'||style.id==='gorilla-box-benicassim')face.way=586081270
   }
   if(style.id==='club-montornes'||style.id==='masia-rodriguez'){
     face.curb=0
     face.nonResidential=true
     if(bi===4790||bi===5352){
       const key=bi===5352?'ebre-planta':i===0?'club-fronton':'club-superior'
       face.gallery=[artwork.indexOf(key)]
       face.galleryDepth=.066
     }
   }
   if(['desierto-de-las-palmas','bruno','el-refugio'].includes(style.id)){
     face.nonResidential=true
     face.curb=0
     if(bi===3455||bi===3485){
       face.gallery=[artwork.indexOf(bi===3455?'bruno-planta':'palmes-planta')]
       face.galleryDepth=.06
     }
   }
   if(style.id==='aquarama'){
     face.nonResidential=true
     face.curb=0
   }
   if(style.id==='buddha-benicassim'){
     face.nonResidential=true
     face.curb=0
     // The unnamed service road only carries the town name in OSM.
     // Leave the venue in the pub directory, without a street plaque.
     if(bi===15222){
       face.gallery=[artwork.indexOf(i===3?'buddha-mural':'buddha-alto')]
       face.galleryDepth=.06
     }
   }
   if(style.id==='benikarts'){
     face.curb=0
     if(!corner)face.way=23972583
     if(bi===3695){
       const key=i===5?'karts-cafe':i===1?'karts-taller':i===2?'karts-bar':'karts-ojo'
       face.gallery=[artwork.indexOf(key)]
       face.galleryDepth=.058
     }
   }
   if(style.id==='kristal-bolera'||style.id==='el-barko'){
     // The path to both doors starts on Frares, across the terrace.
     face.curb=0
     if(!corner)face.way=224867479
     if(bi===16851){
       const key=i===6?'kristal-esquina':i===1||i===7?'kristal-lateral':'kristal-piso'
       face.gallery=[artwork.indexOf(key)]
       face.galleryDepth=.058
     }
   }
   if(bi>=16861&&bi<=16889){
     // The front gates look onto Font Tallada across a 16 m yard.
     // Keep the address of the access, even beyond the pavement scan.
     if(!corner){
       if(bi<=16871)face.way=bi===16871?387486688:586081323
       else face.way=bi===16874||bi===16878?170245643:23972494
     }
     face.curb=0
     const key=bi===16889?'peral-letras':bi===16864?'servicio-alto':bi===16871?'fo-vidrio':
       bi===16870&&i===14?'fo-logotipo':bi===16869||bi===16870?'fo-alta':null
     if(key){face.gallery=[artwork.indexOf(key)];face.galleryDepth=.058}
   }
   if(bi===18183||bi===18222||bi===18219||bi===18244){
     // The return of a run of red brick terraces faces the same road
     // as the hairdresser across the street. Repeat the balcony bays
     // over each continuous frontage, including the 30 m basement.
     const key=bi===18183?'masia-pisos':bi===18222?'evian-terrazas':'torres-pisos'
     const tile=artwork.indexOf(key)
     face.gallery=[tile,tile]
     face.galleryDepth=.059
     // A cut corner has no parallel road. The paved apron of each
     // turn is drawn by the street plan, up to both crosswalks.
     face.curb??=0
     if(!corner){
       if(style.id==='enredados'||style.id==='ujibike')face.way=374568960
       if(style.id==='33studio'||style.id==='aigua-sens')face.way=23946286
       if(style.id==='tintoreria-les-torres')face.way=23945682
     }
   }
   if(style.id==='mitacci'&&!corner)face.way=374568960
   if(style.id==='b-travel')face.curb=0
   if(bi===17433&&i>=62){
     face.way=24020175
     // The planted median, parallel bays and tiled edge are drawn as one run.
     face.curb=0
     const panel=style.panel
     const key=panel==='gual-dos'?'gual-ladrillo':panel==='gual-cuatro'||panel==='cem-caja'||panel==='cem-doble'?'gual-mirador':
       style.id==='centro-educativo-mediterraneo'?'gual-curva':'gual-balcon'
     face.gallery=[artwork.indexOf(key)]
     face.galleryDepth=key==='gual-mirador'?.894:.057
   }
   if(style.id==='carmelitano'){
     // Use the pedestrian section at the gate. Navigation by car still
     // ends on the approach to the island, clear of the cycle lane.
     if(!corner)face.way=192284281
     face.curb=0
     const key=style.panel==='carmel-nave'?'carmel-cornisa':style.panel==='carmel-testero'?'carmel-arco':
       style.panel?'carmel-piso':'carmel-balcones'
     style={...style,gallery:artwork.indexOf(key)}
   }
   if(style.id==='mara-brasa'){
     if(!corner)face.way=23911006
     face.gallery=[artwork.indexOf(style.panel?'mara-lado':'mara-piso')]
     face.galleryDepth=.065
     face.curb=0
   }
   if(style.id==='lavamac-benicassim'){
     face.way=23957917
     face.curb??=4.07
     const key=['elies-casa','elies-reja','elies-zaguan'].includes(style.panel)?'elies-arcos':style.panel?'elies-balcon':'elies-vidrio'
     face.gallery=[artwork.indexOf(key)]
     face.galleryDepth=.069
   }
   if(style.id==='salvador-anticuarios'&&!corner){
     face.gallery=[artwork.indexOf('mercat-1901')]
     face.galleryDepth=.065
   }
   if(style.id==='santa-rita'){
     const key=style.panel==='ermita-casa'?'ermita-pisos':style.panel?'ermita-cal':'ermita-oculo'
     face.gallery=[artwork.indexOf(key)]
     face.galleryDepth=.053
     // The gate opens onto the Clot footpath. The door itself faces
     // the courtyard, which has its own gravel and flagstone path.
     if(!corner){face.way=689505088;face.curb=0}
   }
   if(style.id==='cristaleria-el-canario')face.gallery=[artwork.indexOf('canario-mirador')]
   if(style.id==='nou-casino')face.gallery=[artwork.indexOf('casino-band'),artwork.indexOf('casino-fins')]
   if(!corner&&upperShops.includes(style.id))face.upper=artwork.indexOf(style.id+'-upper')
   face.style='local'
   face.side=side
   face.reach=Math.max(face.reach,reach)
   face.house=style.house||face.house
   const x1=side>0?lo:len-hi,x2=side>0?hi:len-lo
   const headroom=b.arcade?(b.arcade.raised?.38:.423):style.id==='la-rosa-de-los-vientos'?.49:['villa-angelita','apouquet'].includes(style.id)?.263:0
   // The street slopes away from the floor slabs. A sign must stay
   // below the projecting bay, even at the downhill end of the block.
   const ceiling=bi===19706&&i===15||bi===18227||bi===18880&&i===25?3.04:undefined
   const fascia=eurosolShops.includes(style.id)||plazaPanels.includes(style.id)||['montecasim-i','montecasim-ii','repsol'].includes(style.id)
   ;(face.stores??=[]).push({...style,headroom,ceiling,seafront:fascia,left:Math.max(0,x1),right:Math.min(len,x2),reach,corner})
 }
 const styles=catalogueStyles(catalog)
 for(const [i,row] of catalog.entries()){
   if(!row.wall)continue
   const style={...styles[i],tables:row.tables}
   attach(row.wall,style)
   // Continue the dark surround around the clipped corner of the ice
   // cream shop. The door and the full-width lettering face Sant Tomàs.
   const wing=(bi,i,panel,w,reach=.38,fromEnd=false)=>{
     const p=buildings[bi].p
     const length=dist(p[i],p[(i+1)%p.length]),width=w??length
     const start=fromEnd?length-width:0
     const sub=panel?{panel,elevation:artwork.indexOf(panel)}:{}
     attach([bi,i,-1,start,start+width,reach],{...style,...sub,tables:undefined},true)
   }
   // Extend the cladding to a neighbouring door, along the cadastral
   // edge in walk order. Keep the extra bay out of search and routing.
   const infill=(panel,start,end,reach=.38)=>{
     const [bi,i,side]=row.wall,p=buildings[bi].p
     const hi=end??dist(p[i],p[(i+1)%p.length])
     if(hi-start<=.15)return
     attach([bi,i,side,start,hi,reach],{...style,panel,elevation:artwork.indexOf(panel),tables:undefined},true)
   }
   if(row.id==='club-montornes'){
     // The first storey on Ample is below the holiday club entrance.
     // The upper windows and the sloped skylight sit on the same datum.
     for(const i of [0,1])wing(4790,i,'club-piedra')
     wing(4790,6,'club-patio')
     for(const i of [1,3])wing(4789,i,'club-galeria')
     for(const i of [0,2,3])wing(4787,i,'club-piedra')
     wing(4788,1,'club-galeria')
   }else if(row.id==='masia-rodriguez'){
     wing(5363,3,'ebre-garaje')
     wing(5356,2,'ebre-puerta')
     for(const i of [0,1,2])wing(5351,i,'ebre-estancia')
     for(const i of [0,11,15])wing(5352,i,'ebre-estancia')
     for(const i of [0,4])wing(5359,i,'ebre-estancia')
   }else if(row.id==='desierto-de-las-palmas'){
     for(const i of [2,4,8])wing(3477,i,'palmes-lado')
     for(const i of [3,5,6,7,11])wing(3477,i,'palmes-comedor')
     for(const i of [0,1,2,3])wing(3478,i,'palmes-comedor')
     for(const i of [0,3])wing(3485,i,'palmes-piedra')
   }else if(row.id==='bruno'){
     for(const i of [0,2])wing(3449,i,'bruno-ventanal')
     for(const i of [0,1])wing(3450,i,'bruno-ventanal')
     for(const i of [2,3,4])wing(3452,i,'bruno-comedor')
     for(const i of [2,5])wing(3455,i,'bruno-lateral')
     const [,,,lo,hi]=row.wall
     infill('bruno-ventanal',0,lo)
     infill('bruno-ventanal',hi)
     // The veranda conceals the ground floor of the dining room.
     // Keep the high sign on the recessed front instead of putting
     // a second entrance through the veranda.
     const upper=fronts.get(buildings[3455])
     upper[0]={kind:'lane',style:'local',side:-1,reach:.197,seed:3455,nonResidential:true,
       gallery:[artwork.indexOf('bruno-letras')],galleryCount:style.count,galleryDepth:.053}
   }else if(row.id==='el-refugio'){
     for(const i of [5,6,7,8,9,10,14,16])wing(3376,i,'refugi-ventana')
     wing(3376,15,'refugi-lateral')
     for(const i of [11,13])wing(3376,i,'refugi-canto',undefined,.095)
     for(const i of [0,3,5])wing(3375,i,'refugi-almacen')
     wing(3375,4,'refugi-lateral')
   }else if(row.id==='aquarama'){
     // The 37 m wings turn away from the ticket counter. The kiosks
     // share the park's address and face inwards, towards the pools.
     const vendors=(bi,i,panels)=>{
       const p=buildings[bi].p
       const span=dist(p[i],p[i+1])/panels.length
       panels.forEach((key,k)=>{
         const panel='agua-'+key
         attach([bi,i,-1,k*span,(k+1)*span,.86],{...style,panel,elevation:artwork.indexOf(panel)},true)
       })
     }
     vendors(15244,8,['lockers','aseos','helado','puesto'])
     vendors(15239,2,['burguesa','grill','mesas','piedra'])
     wing(15239,6,'agua-aseos')
     wing(15244,7,'agua-aseos')
     for(const i of [3,4,5])wing(15244,i,'agua-lateral')
     for(const i of [14,19,20])wing(15239,i,'agua-lateral')
     // The smaller service buildings repeat the same stone base,
     // louvres and shutters as the wings beside the entrance.
     for(const [bi,doors,vents] of [
       [15237,[2],[0,1,3]],[15238,[4,5],[0,2,7]],[15240,[0],[1,2,3]],
       [15242,[0],[1]],[15243,[2],[1,3]],[15246,[2],[0,1,3]],
       [15247,[0],[1,2,3]],[15248,[0],[1,2,3]],[15249,[0],[1,2,3]]
     ]){
       for(const i of doors)wing(bi,i,i===2&&bi===15246||bi===15249?'agua-aseos':'agua-piedra')
       const p=buildings[bi].p
       for(const i of vents)wing(bi,i,dist(p[i],p[(i+1)%p.length])<9?'agua-rejilla':'agua-lateral')
     }
   }else if(row.id==='buddha-benicassim'){
     wing(15221,4,'buddha-bar')
     wing(15221,2,'buddha-canas')
     wing(15221,1,'buddha-canas')
     wing(15221,0,'buddha-puerta')
     wing(15222,6,'buddha-puerta')
     wing(15223,1,'buddha-bar')
     wing(15223,2,'buddha-puerta')
     wing(15223,3,'buddha-canas')
   }else if(row.id==='benikarts'){
     wing(3694,1,'karts-caseta')
     wing(3694,0,'karts-servicio')
     wing(3694,2,'karts-servicio')
     wing(3695,1,'karts-motor')
     wing(3695,2,'karts-puertas')
     wing(3695,4,'karts-grada')
     wing(3696,0,'karts-cierre')
   }else if(row.id==='kristal-bolera'){
     wing(16851,1,'kristal-torre')
     wing(16851,2,'kristal-banco')
     wing(16851,3,'kristal-torre')
     wing(16851,5,'kristal-porche')
     wing(16851,6,'kristal-jardin')
     wing(16851,7,'kristal-torre')
     wing(16850,1,'kristal-pistas')
   }else if(row.id==='aluminios-soliva'){
     infill('cierva-porton',row.wall[4])
     wing(16874,7,'cierva-medianera')
   }else if(row.id==='almacen-municipal'){
     wing(16863,4,'desert-nueve')
   }else if(row.id==='fobesa'){
     wing(16864,2,'servicio-gris')
     wing(16867,1,'servicio-azul')
     wing(16869,2,'fo-corta')
     wing(16870,2,'fo-corta')
     wing(16870,14,'fo-larga')
     wing(16872,1,'cierva-pares')
     wing(16876,0,'cierva-rampa',undefined,1.22)
     wing(16876,17,'galileo-lateral')
   }else if(row.id==='benimat-gamma'){
     wing(16878,2,'galileo-rojo')
     wing(16879,6,'cierva-verde')
   }else if(row.id==='hielos-la-polar'){
     wing(16861,0,'peral-pizarra')
   }else if(row.id==='motorcasim-s-l'){
     wing(16889,3,'peral-salmon')
   }else if(row.id==='enredados'){
     wing(18183,10,'masia-rincon')
     wing(18183,12,'masia-bajo')
     // The bars across the basement repeat opposite the shop.
     const p=buildings[18222].p,w=dist(p[3],p[0])/3
     for(let j=0;j<3;j++)attach([18222,3,-1,w*j,w*(j+1),.3],
       {...style,panel:'evian-zocalo',elevation:artwork.indexOf('evian-zocalo')},true)
     wing(18222,0,'evian-chaflan')
   }else if(row.id==='33studio'){
     wing(18183,27,'masia-garaje')
     wing(18183,29,'masia-lamas')
   }else if(row.id==='mitacci'){
     wing(18204,2,'evian-garaje')
     wing(18210,5,'evian-cierre')
     wing(18215,2,'evian-portal')
     wing(18214,4,'evian-ventanas')
   }else if(row.id==='tintoreria-les-torres'){
     wing(18219,15,'torres-lunas')
     wing(18219,17,'torres-portal')
     wing(18219,18,'torres-persiana')
   }else if(row.id==='aigua-sens'){
     wing(18219,0,'spa-lamas')
     wing(18219,20,'spa-placa')
   }else if(row.id==='ujibike'){
     wing(18244,14,'uji-banda')
     wing(18244,15,'uji-tienda')
     wing(18244,16,'uji-vado')
     wing(18244,10,'uji-lateral')
     wing(18244,11,'uji-banda')
     wing(18244,12,'uji-banda')
   }else if(row.id==='carmelitano'){
     infill('carmel-patio',0,row.wall[3])
     infill('carmel-patio',row.wall[4])
     wing(16857,7,'carmel-nave')
     wing(16857,8,'carmel-ala')
     wing(16857,10,'carmel-ala')
     wing(16857,11,'carmel-testero')
   }else if(row.id==='snap'){
     wing(17433,62,'gual-dos')
   }else if(row.id==='clinica-urko-tarrega'){
     wing(17433,65,'gual-cuatro')
   }else if(row.id==='centro-educativo-mediterraneo'){
     wing(17433,66,'cem-caja')
     wing(17433,67,'cem-doble')
     wing(17433,69,'cem-luna')
     wing(17433,71,'cem-luna')
     wing(17433,72,'cem-giro')
     wing(17433,73,'cem-giro')
   }else if(row.id==='mara-brasa'){
     wing(18163,5,'mara-ventana')
     wing(18163,7,'mara-ventanas')
   }else if(row.id==='piscina-municipal'){
     wing(21068,4,'piscina-lamas')
     wing(21068,6,'piscina-letras')
     wing(21068,8,'piscina-retorno')
     wing(21068,9,'piscina-panel')
     wing(21068,10,'piscina-discos')
   }else if(row.id==='cafeteria-piscina'){
     wing(21068,14,'piscina-ladrillo')
     wing(21068,21,'piscina-bar')
     wing(21068,22,'piscina-salida')
     wing(21068,13,'piscina-menu')
   }else if(row.id==='pabellon-municipal'){
     wing(21066,2,'pabellon-testero')
     wing(21066,4,'pabellon-ventanas')
   }else if(row.id==='lavamac-benicassim'){
     wing(20456,12,'elies-portal')
     wing(20456,14,'elies-persiana',undefined,.99)
     wing(20459,8,'elies-casa')
     wing(20459,9,'elies-zaguan')
     wing(20459,10,'elies-reja')
   }else if(row.id==='santa-rita'){
     wing(773,2,'ermita-derecha')
     wing(865,2,'ermita-izquierda')
     wing(771,4,'ermita-hastial')
     wing(771,6,'ermita-casa')
   }else if(row.id==='montecasim-i'){
     infill('montecasim-servicios',0,row.wall[3])
     infill('montecasim-taller',row.wall[4])
     for(const i of [1,3])wing(21994,i,'montecasim-muro')
   }else if(row.id==='montecasim-ii'){
     for(const i of [0,2])wing(3605,i,'montecasim-lado')
   }else if(row.id==='repsol'){
     wing(13875,0,'mas-frares-piedra')
     wing(13875,2,'mas-frares-angulo')
     wing(13875,3,'mas-frares-puerta')
   }else if(row.id==='alumibe'){
     wing(268,6,'alameda-cinco')
     wing(268,7,'alameda-buzon')
   }else if(row.id==='aluminios-torguel'){
     wing(310,0,'torguel-canto')
     wing(304,1,'torguel-reja')
   }else if(row.id==='puente-de-hierro'){
     infill('puente-paves',row.wall[4])
     wing(22676,12,'puente-11')
     wing(22675,1,'puente-rejas')
   }else if(row.id==='siomara'){
     wing(21906,2,'asador-pollos')
     wing(21906,3,'asador-menu')
     wing(21902,9,'asador-placa',undefined,.94)
     wing(21902,6,'asador-portal')
   }else if(row.id==='siomara-carrer-de-sant-a'){
     wing(288,8,'siomara-carta')
     wing(288,10,'siomara-cristal',10.17,.71)
     wing(288,10,'siomara-puertas',dist(buildings[288].p[10],buildings[288].p[0])-10.17,.31,true)
   }else if(row.id==='salvador-anticuarios'){
     wing(22044,3,'anticuario-reja')
     wing(22044,5,'anticuario-muro')
   }else if(row.id==='solet'){
     // The corner on Bayer has its own three narrow cadastral faces.
     infill('solet-bandas',row.wall[4])
     wing(21761,3,'solet-esquina')
     wing(21761,2,'solet-luz')
     wing(21762,2,'solet-bayer',undefined,.75)
     wing(21762,3,'solet-vuelta')
   }else if(row.id==='ochentaynueve'){
     wing(780,2,'ochenta-celosia')
     wing(780,3,'ochenta-lateral')
     wing(780,5,'ochenta-cortina')
   }else if(row.id==='la-tendeta-de-alejandra'){
     wing(10453,34,'tendeta-364')
     wing(10453,31,'tendeta-door')
   }else if(row.id==='mundo-mascota'){
     wing(10459,3,'pet-door')
     wing(10459,4,'pet-letters')
   }else if(row.id==='santa-pola'){
     wing(10453,21,'pola-door')
   }else if(row.id==='clinica-miguel-gimeno'){
     wing(10453,16,'gimeno-door')
   }else if(row.id==='maros-estilistas'){
     wing(10453,11,'maros-door')
   }else if(row.id==='camping-gran-avenida'){
     wing(13285,0,'recepcion-lateral')
     wing(13284,1,'avenida-bar')
     wing(13284,2,'avenida-porche')
     wing(13284,3,'avenida-bar')
     wing(13284,4,'avenida-puerta')
   }else if(row.id==='agemar'){
     wing(11246,3,'bailen-veranda')
   }else if(row.id==='la-cabana'){
     wing(12750,1,'cabana-grille')
     wing(12752,0,'cabana-menu')
     wing(12752,2,'cabana-grille')
   }else if(row.id==='camping-tauro'){
     wing(11942,0,'tauro-glass')
     wing(11942,2,'tauro-glass')
   }else if(row.id==='papeleria-vallejo'){
     infill('taina-corner',0,7.27)
     infill('trinquet-3',7.27,row.wall[3])
   }else if(row.id==='latelier-de-clara'){
     wing(20856,8,'oliver-6',undefined,.58)
     wing(20861,1,'oliver-lattice')
   }else if(row.id==='servitrama-sl'){
     wing(20870,4,'oliver-16',undefined,.78)
   }else if(row.id==='caliu'){
     infill('creus-2',0,row.wall[3])
   }else if(row.id==='sapa-nails'){
     // The three windows are on Les Creus. The doorway is on the
     // short turn facing Bayer. Keep one destination for both.
     wing(21321,4,'sapa-entrada',undefined,.128)
   }else if(row.id==='nou-casino'){
     // The coffee shop opens onto the park, beyond the other end of the hall.
     wing(21237,1,'casino-curtains')
     wing(21236,5,'casino-hall')
     wing(21232,4,'casino-steps')
   }else if(row.id==='cristaleria-paolo-paterno'){
     const p=buildings[21702].p,half=dist(p[1],p[2])*.5
     wing(21702,1,'creus-7',half)
     wing(21702,1,'creus-5',half,.38,true)
   }else if(row.id==='lacolada'){
     // The door is on the chamfer. The two blue returns belong to the
     // same business and the next stone door serves the flats upstairs.
     const wall=buildings[19921].p,glazing=5.31
     wing(19921,0,'tucolada-glass',glazing,.38,true)
     wing(19921,0,'tucolada-gate',dist(wall[0],wall[1])-glazing)
     wing(19921,2,'oliveres-21',catalog.find(t=>t.id==='decomadera').wall[3],.89)
   }else if(row.id==='cris-ela'){
     infill('oliveres-19',row.wall[4],22.42)
     infill('oliveres-17',22.42,32.45)
     infill('oliveres-15',32.45)
   }else if(row.id==='la-seta-azul'){
     infill('oliveres-sheds',row.wall[4])
     infill('oliveres-utility',0,row.wall[3])
   }else if(row.id==='butterfly-nails'){
     infill('butterfly-portal',0,row.wall[3])
   }else if(row.id==='hotel-eco-avenida'){
     // Four identical bays. Use one texture with four physical setbacks.
     for(const edge of [18,20,22,24])wing(19145,edge,'eco-room')
   }else if(row.id==='jardines-mica'){
     wing(19280,19,'mica-window')
   }else if(row.id==='clinica-dental-zaldivar'){
     wing(19190,7,'sanguesa-ten')
     wing(19198,8,'sanguesa-doors')
     wing(19198,7,'sanguesa-blue')
   }else if(row.id==='fisioterapia-y-osteopatia-maria-silvestre'){
     wing(20556,1,'silvestre-side')
     wing(20558,1,'estacio-gate')
     wing(20557,1,'estacio-door')
     wing(20559,1,'estacio-land')
   }else if(row.id==='els-llauradors'){
     wing(17842,2,'llauradors-gallery')
     wing(17842,1,'llauradors-side')
     wing(17842,5,'llauradors-bars')
     wing(17842,10,'cubells-doors')
   }else if(row.id==='tarrega'){
     wing(18429,2,'cubells-garage')
   }else if(row.id==='hs-fincas'){
     wing(19133,0,'cubells-twenty')
   }else if(row.id==='fruteria-tarrega'){
     infill('tarrega-portal',row.wall[4])
   }else if(row.id==='karlos-torres'){
     infill('tarrega-twenty',0,row.wall[3])
     infill('tarrega-white',row.wall[4])
     wing(18278,11,'tattoo-entry')
     wing(18276,8,'tarrega-eighteen')
   }else if(row.id==='kinesis'){
     wing(18372,10,'kinesis-stone')
   }else if(row.id==='peluqueria-xaro'){
     wing(17810,2,'desert-nine')
   }else if(row.id==='inmuebles-benicasim'){
     wing(17795,1,'desert-garage')
   }else if(row.id==='piscinas-interlagos'){
     wing(17892,0,'desert-tile')
     wing(17892,1,'pool-images')
   }else if(row.id==='automecanica-jj'){
     wing(16861,1,'jj-logo')
   }else if(row.id==='adam'){
     infill('segarra-six',row.wall[4],9.21)
     infill('segarra-gates',9.21,19.92)
   }else if(row.id==='roger'){
     infill('segarra-eight',19.92,row.wall[3])
   }else if(row.id==='clam-zapateros'){
     infill('segarra-corner',row.wall[4])
   }else if(row.id==='emily-boutique'){
     // Three current shopfronts share the same number. The bakery
     // and the driving school have their old links in trips.js.
     infill('colon-doors',row.wall[4],15.05)
     infill('colon-portal',15.05,19.42)
   }else if(row.id==='casa-juan'){
     infill('colon-three',row.wall[4])
   }else if(row.id==='peluqueria-oclock'){
     wing(19675,20,'colon-blinds')
     wing(19675,21,'colon-blocks')
     wing(19675,18,'colon-olas')
   }else if(row.id==='hotel-bulevard'){
     wing(18829,3,'bulevard-wing')
     wing(18831,5,'bulevard-tower')
   }else if(row.id==='peluqueria-issa'){
     infill('albeniz-five',row.wall[4],catalog.find(t=>t.id==='motorcasim-albeniz').wall[3])
     wing(18302,27,'albeniz-angle')
   }else if(row.id==='benivet'){
     const end=catalog.find(t=>t.id==='motorcasim-albeniz').wall[4]
     infill('albeniz-three',end,row.wall[3])
     infill('albeniz-grilles',row.wall[4])
   }else if(row.id==='cafe-rebeca'){
     wing(18227,7,'rebeca-side')
   }else if(row.id==='aqua'){
     wing(18227,8,'albeniz-fourteen')
     wing(18227,10,'albeniz-sixteen')
   }else if(row.id==='grupo-benicassim'){
     wing(18227,12,'grupo-side',6.42)
   }else if(row.id==='la-corretgera'){
     wing(18880,24,'corretgera-side')
   }else if(row.id==='marhhe'){
     // From the corner glass to the vending bank. Ocaso occupies the
     // last part of the same straight wall on the Sequiota side.
     wing(19732,0,'marhhe-return',undefined,1.08)
     const [bi,i,,,hi]=catalog.find(t=>t.id==='seguros-ocaso').wall,p=buildings[bi].p
     wing(bi,i,'marhhe-side',dist(p[i],p[(i+1)%p.length])-hi,1.08,true)
   }else if(row.id==='estanco-2'){
     wing(19747,2,'chornet-tobacco')
   }else if(row.id==='benilex'){
     infill('benilex-porch',0,row.wall[3])
     infill('benilex-blind',row.wall[4])
   }else if(row.id==='oxyform'){
     infill('oxyform-wall',0,row.wall[3])
   }else if(row.id==='limpiezas-benicasim'){
     infill('sequiota11-grille',0,row.wall[3])
     infill('sequiota11-garage',row.wall[4])
   }else if(row.id==='as-alba-soler'){
     infill('sequiota4-garage',0,row.wall[3])
     infill('sequiota4-pier',row.wall[4])
   }else if(row.id==='kofu'){
     infill('portal15',catalog.find(t=>t.id==='pizarro').wall[4],row.wall[3])
   }else if(row.id==='como-en-casa'){
     infill('sequiota-iron',0,row.wall[3])
   }else if(row.id==='blazquez'){
     infill('illustracio-gate',0,row.wall[3])
   }else if(row.id==='celia'){
     infill('illustracio-drive',row.wall[4])
   }else if(row.id==='san-miguel-e-hijos'){
     wing(17716,4,'magic-side')
   }else if(row.id==='petinats-piluka'){
     wing(17912,6,'bodolz-door')
     wing(17912,9,'bodolz-window')
   }else if(row.id==='nieves'){
     wing(17453,2,'nieves-window',8.39,.33,true)
     wing(17453,4,'nieves-blind',7.09)
   }else if(row.id==='fisiomats'){
     infill('sport-garage',row.wall[4])
   }else if(row.id==='autoescola-el-desert'){
     wing(17716,0,'desert-door')
   }else if(row.id==='oficina-de-correos'){
     wing(17712,12,'postal-garage')
     infill('postal-door',row.wall[4],catalog.find(t=>t.id==='gloria-leon').wall[3])
   }else if(row.id==='gloria-leon'){
     infill('pere-wall',row.wall[4])
   }else if(row.id==='narsan'){
     wing(17712,10,'narsan-door')
   }else if(row.id==='acoserbe'){
     wing(17433,47,'pere-one')
   }else if(row.id==='kilkenny-centro-de-ingles'){
     // The counter polygon runs in the opposite direction from the old
     // cadastral walls. The two neighbours share its lintel and side.
     const [bi,i,side,lo,hi]=row.wall,[a,end]=buildings[bi].p
     for(const [panel,u,v] of [['querol-blind',0,lo],['querol-garage',hi,dist(a,end)]]){
       attach([bi,i,side,u,v,.24],{...style,panel,elevation:artwork.indexOf(panel)},true)
     }
   }else if(row.id==='pescalamarsala'){
     wing(19644,6,'cebo-side')
   }else if(row.id==='framiser'){
     wing(19706,11,'framiser-side')
   }else if(row.id==='aula-reggia'){
     wing(19706,1,'aula-side',undefined,.63)
   }else if(row.id==='itinerantur-estatut'){
     wing(18917,1,'estatut-wall')
     wing(18911,6,'estatut-wall')
     wing(18913,1,'estatut-garage')
   }else if(row.id==='inter-shopping-benicassim'){
     wing(18949,1,'shopping-side')
     wing(18949,7,'shopping-side',4.02,.244,true)
   }else if(row.id==='dormoa'){
     wing(18311,2,'colchon-side')
     wing(18311,3,'colchon-side',catalog.find(t=>t.id==='acm-nails').wall[3])
   }else if(row.id==='chino-hung'){
     wing(18303,1,'hung-side')
   }else if(row.id==='auto-reparaciones-morales-sl'){
     wing(13872,4,'morales-office')
     wing(13871,4,'morales-side')
   }else if(row.id==='sedano-interiorismo'){
     wing(17832,6,'sedano-puerta',undefined,.94)
     wing(17832,7,'sedano-lateral',undefined,1.28)
   }else if(row.id==='kailani'){
     wing(18972,0,'kailani-side')
   }else if(row.id==='the-phone-shop'){
     wing(19090,1,'phone-side',4.21,.33,true)
   }else if(row.id==='roots'){
     // The short projection between the two lengths of glass is the
     // only entrance. Keep both windows behind that step in the plan.
     wing(19047,2,'roots-side')
     wing(19047,0,'roots-side')
     wing(19047,9,'roots-side')
     const p=buildings[19047].p
     wing(19047,8,'roots-side',dist(p[8],p[9])-19.42,.27,true)
   }else if(row.id==='dinamic'){
     wing(19966,2,'dinamic-side')
   }else if(row.id==='nou-cafe'){
     wing(19921,3,'nou-side')
   }else if(row.id==='clinica-miriam-arbas'){
     wing(19932,1,'arbas-side')
   }else if(row.id==='mamma-luisa'){
     const [block]=row.wall
     wing(block,4,'mamma-side',2.1,0)
     wing(block,3,'mamma-side',6.98,.56)
   }else if(row.id==='la-pimienta-rosa'){
     // The second dining room faces onto Bayer, across from the bakery site.
     wing(21764,0,'pimienta-side',undefined,.65)
   }else if(row.id==='el-mejillon'){
     wing(21197,0,'mejillon-side',8.4,.74,true)
   }else if(row.id==='santa-lucia'){
     wing(21871,3,'seguros-side')
   }else if(row.id==='fotoestudi-marti'){
     // The studio still has lettering on the old window next to
     // Los Jijonencos, across the street from the listed shop.
     wing(21410,0)
   }else if(row.id==='banco-sabadell'){
     const p=buildings[21711].p
     const other=catalog.find(t=>t.id==='bbva')
     const end=dist(p[7],p[0])
     attach([21711,7,-1,other.wall[4]+.01,end,.3],
       {...style,panel:'sabadell-side',elevation:artwork.indexOf('sabadell-side')},true)
   }else if(row.id==='merca-euro-sant-tomas'){
     wing(21716,44,'bazar-side',undefined,1.26)
   }else if(row.id==='el-charquito'){
     wing(20074,5,'charquito-side')
   }else if(row.id==='casa-vicente'||row.id==='neutral'){
     const side=row.id==='casa-vicente'
     const bi=side?21248:row.wall[0],p=buildings[bi].p
     const styleSide={...style,tables:undefined,elevation:artwork.indexOf(side?'vicente-side':'neutral-side')}
     for(const i of side?[6]:[4,5])attach([bi,i,-1,0,dist(p[i],p[i+1]),.14],styleSide,true)
   }else if(row.id==='clinica-dental'||row.id==='oii-sushi'){
     const [block]=row.wall,clinic=row.id==='clinica-dental'
     const p=buildings[block].p
     const flank={...style,tables:undefined,elevation:clinic?artwork.indexOf('dental-side'):style.elevation}
     for(const i of clinic?[16,17,18,19,20,21,22]:[8]){
       attach([block,i,-1,0,dist(p[i],p[i+1]),clinic?.14:.47],flank,true)
     }
   }
 }
 // Use the same render and joinery on both faces of a corner, even if
 // the upper projecting bay sits on a separate cadastral footprint.
 for(const [b,faces] of fronts){
   const finish=tomasFinish(b)||bayerFinish(b)||centreFinish(b)
   if(finish)for(const face of Object.values(faces)){
     face.tint=finish.body
     if(finish.garages&&face.kind==='colon'&&!face.stores&&face.plate==null){
       face.style='garage'
       face.shutters=true
     }
     face.house=finish.house||face.house
   }
 }
 return {fronts,buildings,labels}
}
