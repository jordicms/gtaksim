// Cierres de La Parreta y Montornés que eran estimados y ya se han mirado desde la calle
// (vista pública de noviembre de 2024 y, en los trozos sin foto nueva, la anterior). Dan a la
// Parreta, Les Palmes, la Pobla, Ample, Terrerola y Riu Ebre. Forma y despiece, de la foto;
// las alturas, aproximadas. Lo visto manda sobre lo estimado en vallas.js.
const cal='#f8f6f0',tapa='#e9e6dd',negro='#34383a',pardo='#4a3a30',gris='#8d9193',verde='#a9c492',malla='#4f6b57'
const arena='#c4b9a4',dorada='#c9b795'
const muro=(h,c=cal)=>[h,.213,c],laja=(h,c=arena)=>[h,.313,c,'laja'],obra=(h,c)=>[h,.213,c,'ladrillo']
const pilar=(h,c=cal,paso=4.8,acabado)=>[.413,h,c,tapa,acabado,paso]
const reja=(base,h,que,c)=>[+(h-base).toFixed(3),que,c,h]
const seto=h=>[h,.613,verde]
const blanca=(h=1.7)=>[cal,'lamasBlancas',h],barrotes=(c=negro,h=1.613)=>[c,'barras',h]
// Finca, cómo es y a qué frentes toca (todos, si no se dice): en las esquinas, la otra
// calle conserva lo que tenía.
const este=[
 [2385,{muro:muro(1.5,'#ddd3bd'),jamba:pilar(1.7,'#ddd3bd'),seto:seto(1.8),hoja:[pardo,'liston',1.613]}],
 [266,{muro:laja(.7),pilar:pilar(1.2,arena,4.8,'laja'),seto:seto(1.8),hoja:[malla,'alambre',1.713]}],
 [2476,{muro:muro(.9),reja:reja(.9,1.4,'celosia',cal),pilar:pilar(1.55,'#a88877',6,'laja'),seto:seto(1.95),hoja:blanca()}],
 [2465,{muro:muro(1.25,'#cdb273'),jamba:pilar(1.45,'#cdb273'),hoja:[pardo,'barras',1.613]}],
 [2474,{muro:laja(1.3,'#ad8e85'),jamba:pilar(1.5,'#ad8e85',4.8,'laja'),seto:seto(1.95),hoja:[pardo,'barras',1.713]}],
 [2468,{muro:obra(1,'#a8705c'),reja:reja(1,1.4,'celosia',cal),pilar:pilar(1.5,'#a8705c',4.8,'ladrillo'),hoja:barrotes(cal)}],
 [2469,{muro:laja(.6),reja:reja(.6,1.1,'barras',cal),pilar:pilar(1.3,arena,4.8,'laja'),seto:seto(1.8),hoja:[cal,'lisa',1.6]}],
 [2704,{muro:laja(.5),reja:reja(.5,1.6,'liston',pardo),pilar:pilar(1.7,arena,4.8,'laja'),hoja:[pardo,'liston',1.7]},[0,1]]
]
const centro=[
 // Avinguda de la Parreta
 [2136,{muro:laja(.5,'#c0b196'),pilar:pilar(1.35,cal,4.2),seto:seto(1.9)},[0,1,2]],
 [2207,{muro:muro(.55,'#c9c2b6'),reja:reja(.55,1.45,'barras',cal),pilar:pilar(1.5,'#98604f',4.2,'ladrillo'),seto:seto(1.35)},[0,1,2,3]],
 [2390,{muro:muro(.85),reja:reja(.85,1.45,'lamas','#4c5053'),pilar:pilar(1.35,cal,4.4),hoja:['#4c5053','lamas',1.6]},[1,2]],
 [2391,{muro:muro(.85,'#8f5450'),reja:reja(.85,1.35,'celosia','#ece2c4'),pilar:pilar(1.4,'#8f5450',4.2),hoja:barrotes(negro,1.5)},[0,1]],
 [2395,{muro:muro(.5,'#dcd7cc'),reja:reja(.5,1.65,'brezo','#4a3f38'),jamba:pilar(1.8),hoja:['#4a3f38','liston',1.6]},[1,2]],
 [2411,{muro:muro(.6,'#c3a18f'),reja:reja(.6,1.35,'lamasBlancas',cal),jamba:pilar(1.5,'#b9b8b2'),hoja:blanca(1.5)}],
 [2397,{muro:muro(.55),pilar:pilar(1.2,cal,4.2),seto:seto(1.7),hoja:['#55585b','lamas',1.7]}],
 // Avinguda de les Palmes
 [2359,{muro:laja(.7),reja:reja(.7,1.6,'chapa','#3f4345'),pilar:pilar(1.7,arena,4.8,'laja'),hoja:['#3f4345','lisa',1.7]}],
 [2361,{muro:muro(.45,'#dccaa2'),seto:seto(2.2),hoja:barrotes()}],
 [2365,{muro:laja(.5,'#bda28d'),reja:reja(.5,1.85,'lamasBlancas',cal),pilar:pilar(1.95,'#bda28d',4.8,'laja'),hoja:blanca(1.9)}],
 [2366,{muro:laja(.35,'#d9cfbb'),jamba:pilar(1.5,'#ece0c8'),seto:seto(2),hoja:[cal,'lisa',1.5]}],
 [2368,{muro:muro(1.1,'#e0cfa4'),reja:reja(1.1,1.5,'liston','#3a2f2a'),pilar:pilar(1.6,'#e0cfa4'),hoja:['#3a2f2a','liston',1.65]}],
 [2369,{muro:muro(1.45,'#cfc9bd'),jamba:pilar(1.6,'#cfc9bd'),hoja:[cal,'lisa',1.45]}],
 [2370,{muro:muro(1.5,'#cda887'),jamba:pilar(1.75,'#cda887'),hoja:[pardo,'lisa',1.7]}],
 [2373,{muro:muro(1.3,'#985f53'),pilar:pilar(1.5,'#985f53'),hoja:['#7d4a4c','lisa',1.5]}],
 [2376,{muro:laja(.55,'#c5beb0'),reja:reja(.55,.95,'liston','#6b4a36'),pilar:pilar(1.15,'#c5beb0',4.8,'laja'),seto:seto(1.75),hoja:['#6b4a36','liston',1.5]}],
 [2377,{muro:muro(.55),pilar:pilar(1),seto:seto(1.95),hoja:[pardo,'liston',1.613]}],
 [2494,{muro:muro(1),jamba:pilar(1.7),seto:seto(1.75),hoja:[cal,'lisa',1.7]}],
 [2507,{muro:muro(.7,'#77716a'),seto:seto(2)},[1]],
 [2508,{muro:muro(1.6)},[0]],
 [2425,{muro:muro(.3,'#c9b79a'),seto:seto(2)},[1,2,3]],
 [2426,{muro:muro(1.4),jamba:pilar(1.5),hoja:[gris,'barras',1.5]}],
 [2430,{muro:muro(.85),reja:reja(.85,1.35,'celosia',cal),pilar:pilar(1.5,cal,6),seto:seto(2.6)},[0]],
 [2379,{muro:laja(.9),pilar:pilar(1.6,'#9f7560',4.8,'ladrillo')},[1,2,3,4]],
 [2439,{muro:muro(.95,'#d0a289'),reja:reja(.95,1.9,'alambre','#54605a'),hoja:['#54605a','alambre',1.8]}],
 [2448,{muro:muro(.55),pilar:pilar(1.2),seto:seto(1.75),hoja:[malla,'alambre',1.6]},[0]],
 // Avinguda de la Pobla
 [2492,{muro:laja(1.3,'#b5a288'),reja:reja(1.3,1.75,'barras','#936a50'),jamba:pilar(1.9,'#b5a288',4.8,'laja'),hoja:['#b98a5c','lisa',1.813]}],
 [2491,{muro:[1.9,.213,'#c2a48c','ladrillo','#a8553f'],jamba:pilar(2,'#c2a48c',4.8,'ladrillo'),hoja:[pardo,'lisa',1.9]}],
 [2489,{muro:obra(.75,'#8f6552'),reja:reja(.75,1.7,'lamasBlancas',cal),pilar:pilar(1.8,'#8f6552',4.8,'ladrillo'),hoja:blanca()}],
 [2487,{muro:muro(.25,'#b9b8b2'),reja:reja(.25,1.15,'barras','#3f6a55'),pilar:pilar(1.3,cal,5),hoja:barrotes('#3f6a55',1.5)}],
 [2477,{muro:muro(.75,'#ddd6c6'),reja:reja(.75,1.25,'barras',negro),pilar:pilar(1.4,'#ddd6c6'),seto:seto(1.9),hoja:[gris,'lamas',1.5]}]
]
const montornes=[
 // Avinguda de la Parreta
 [2398,{muro:muro(.5,'#e9e2d2'),pilar:pilar(1.15,'#e9e2d2',4),seto:seto(1.6),hoja:barrotes()}],
 [2399,{muro:muro(.35),jamba:pilar(1.2),seto:seto(1.3),hoja:barrotes(cal,1.313)}],
 [2297,{muro:muro(.5),seto:seto(1.6)},[1,2]],
 [2306,{muro:muro(.2,'#b9b8b2'),reja:reja(.2,1.1,'alambre',malla),seto:seto(1)},[1,2]],
 // La pista de tenis: muro de piedra y malla alta.
 [2308,{muro:laja(.9,'#c9bfae'),reja:reja(.9,3.1,'alambre',gris)},[0,1]],
 [2287,{muro:muro(1.1,'#d3bfa0'),reja:reja(1.1,1.75,'lamasBlancas',cal)},[2,3]],
 [2286,{muro:laja(.5),reja:reja(.5,1.5,'lamasBlancas',cal)},[0,1,2]],
 [2285,{muro:muro(.2,'#dcc08c'),seto:seto(2.1)},[2,3]],
 // Carrer Ample
 [2285,{muro:obra(.75,'#9f7560'),reja:reja(.75,1.6,'lamasBlancas',cal),pilar:pilar(1.7,'#9f7560',4.8,'ladrillo'),hoja:blanca()},[0,1]],
 [2238,{muro:laja(.4),reja:reja(.4,1.5,'lamas','#7d8288'),jamba:pilar(1.5,arena,4.8,'laja'),seto:seto(1.8),hoja:barrotes()},[0,1]],
 [2236,{muro:laja(.5,'#cbb596'),reja:reja(.5,1.6,'chapa','#ece3cc'),pilar:pilar(1.7,'#cbb596',4.8,'laja'),hoja:['#ece3cc','lisa',1.55]}],
 [2283,{muro:laja(.45,'#a98c7e'),reja:reja(.45,1.65,'lamasBlancas',cal),pilar:pilar(1.8,'#a98c7e',4.8,'laja'),hoja:blanca()}],
 [2037,{muro:laja(.35,'#cfc4ae'),jamba:pilar(1.1,'#cfc4ae',4.8,'laja'),seto:seto(2),hoja:barrotes(negro,1.2)}],
 [2038,{muro:laja(.3,'#cfc4ae'),reja:reja(.3,1,'barras',negro),seto:seto(1.75)},[0,1]],
 [1920,{muro:laja(.6,'#cfc8b8'),pilar:pilar(1.5,'#cfc8b8',4.8,'laja'),seto:seto(1.55)},[1,2]],
 // Terrerola y Riu Ebre
 [2221,{muro:muro(1.65),seto:seto(1.8)},[1]],
 [2225,{muro:laja(.8,dorada),seto:seto(1.3)},[1,2,3,4,5,6]],
 [2122,{muro:muro(.4),pilar:pilar(1),seto:seto(2.1),hoja:blanca()}],
 [2226,{muro:obra(.95,'#a07f6f'),pilar:pilar(1.15,'#a07f6f',4.8,'ladrillo'),seto:seto(2.1)},[0]],
 [2224,{muro:muro(.4),reja:reja(.4,1.3,'alambre',gris),seto:seto(1.7)},[0,1]],
 [2234,{muro:muro(.25,'#e6dfcd'),seto:seto(1.5)},[1,2]],
 [2229,{muro:muro(.15,'#cdb794'),seto:seto(2.1)},[0,1]],
 [2041,{muro:laja(.5,dorada),seto:seto(1.9)},[1,2]]
]
export function vistaCalle(vallas,zona){
 for(const [cp,st,lineas]of {este,centro,montornes}[zona]){
   const v=vallas.get(cp)
   if(!v)throw Error('Sin cierre en '+cp)
   if(lineas)v.frentes={...v.frentes,...Object.fromEntries(lineas.map(j=>[j,st]))}
   else Object.assign(v,{st,source:'V'})
 }
}
