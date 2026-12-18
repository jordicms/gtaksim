// The corner on Mossén Elíes, the broad white house and the stone
// backs onto Miquel Peris i Segarra. Leave the two store bays and the
// three decorative wings of Lavamac on their bespoke aquatic artwork.
const linen='#f6f0dc',chalk='#fffdf6',sand='#d6ac6c',oak='#765039',iron='#363439'
const mint='#517169',brick='#ac6948'
const old={tone:linen,trim:sand,ground:[],plain:true}
const outer={tone:'#e3caad',ground:[],trim:'#ac8f7a',plain:true}
const shed={...outer,finish:'pelado',dado:['#bc9378',.437,'mamposteria']}
const gym={tone:'#e8ce9a',ground:[],trim:'#dbbc8f'}
const grey={tone:'#eadacc',ground:[],trim:'#d8c6b6'}
const bar=(t,w=1.006,metal=iron)=>[t,w,'media',.998,2.38,'#fcecea',metal]
const lintel=(t,w)=>[t,w,2.42,.155,.171,sand]
const window=t=>[t,1.173,'media',.891,2.291]
export const historica=[
 [20454,11,'-767.8,-96.4/-767.6,-81.9/2','3dd',{...old,tone:chalk,storeys:[2,7.165],dado:[sand,.929],surround:sand,lozenges:true,
   ground:[bar(.123,2.318),bar(.363,.582),[.593,1.971,'gozne',.034,2.768],bar(.832,.691)],
   upper:[.123,.363,.593,.832].map(t=>[t,1.156,'mallorquin',.724,2.749]),
   rails:[[.593,2.518,.868,'barras',iron]],slab:'#b49671',
   patches:[[.123,2.251,1.241,1.064,'#a69882'],[.593,2.121,2.575,.21,sand]],
   ledges:[lintel(.123,2.755),[.592,2.681,3.291,.164,.947,'#cfb37c']]}],
 [20454,0,'-767.6,-81.9/-776.5,-81.4/2','3df',{...old,upper:[[.356,1.098,'nogal',.166,2.436]],crest:[[0,.187],[.388,.187],[.39,.746],[.919,.746],[.92,.516],[1,.516]]}],
 [20454,1,'-776.5,-81.4/-776.5,-84.4/2','3ea',old],
 [20454,2,'-776.5,-84.4/-776.6,-92.3/2','3ea',{...old,upper:[[.176,1.041,'portada',.742,2.145],[.564,1.171,'mallorquin',.352,2.161]],cap:['talla',2,.498,sand]}],
 [20454,3,'-776.6,-92.3/-780.9,-92.4/2','3ea',{...old,teja:true,plain:false}],
 [20454,4,'-780.9,-92.4/-787.5,-92.6/2','3ea',{...old,teja:true,plain:false}],
 [20454,5,'-787.5,-92.6/-787.4,-94.3/2','3dq',old],
 [20454,6,'-787.4,-94.3/-787.4,-97/2','3dq',old],
 [20454,7,'-787.4,-97/-785.3,-96.9/2','3dq',shed],[20454,8,'-785.3,-96.9/-784.7,-96.9/2','3dq',shed],
 [20454,9,'-784.7,-96.9/-779.6,-96.7/2','3dq',{...shed,teja:true,plain:false}],
 [20454,10,'-779.6,-96.7/-767.8,-96.4/2','3dp',{...old,upper:[[.391,1.039,'mallorquina',.642,2.317,oak]],crest:[[0,.721],[.456,.721],[.461,.382],[1,.382]]}],
 [20453,3,'-767.6,-81.9/-767.5,-75.3/1','3de',{...old,surround:sand,dado:[sand,.929],storeys:[1,3.42],
   ground:[bar(.454,2.61),[.865,1.032,'carbon',.072,2.395,'#9b9e8e','barras']],
   ledges:[lintel(.454,2.948),lintel(.865,1.329),[.498,6.625,3.27,.151,.093,'#c7af86']],
   cap:['balaustre',3,.824,'#cab59a'],patches:[[.103,1.258,.814,1.912,'#dcd3bd','pelado']]}],
 [20453,0,'-767.5,-75.3/-776.3,-75.1/1','3df',{...old,finish:'pelado',cap:['balaustre',3,.863,'#d1b892']}],
 [20453,1,'-776.3,-75.1/-776.5,-81.4/1','3ea',{...old,finish:'pelado'}],
 // The BU along the plaza remains closed and low. No invented doors or
 // street-facing windows. The actual lean-to appears at the end only.
 [20452,0,'-799.4,-71.1/-804,-71.3/1','3ea',{...outer,finish:'pelado',sign:[.51,.851,2.332,1.081,'pintada']}],
 [20452,1,'-804,-71.3/-803.9,-74.1/1','3do',{...outer,finish:'mamposteria'}],
 [20452,2,'-803.9,-74.1/-803.4,-97.4/1','3do',{...outer,storeys:[1,2.446],finish:'mamposteria',dado:['#e8c1a6',.345,'pelado'],
   ledges:[[.5,23.316,2.581,.131,.054,'#8e7459']],
   sign:[.653,.638,2.59,1.172,'pintada']}],
 [20452,3,'-803.4,-97.4/-799.5,-97.3/1','3dq',{...shed,lean:[4.236,1.842,'pelado']}],
 [20452,4,'-799.5,-97.3/-787.4,-97/1','3dq',{...shed,lean:[4.22,1.844,'pelado'],
   patches:[[.51,.234,.488,2.199,'#816445'],[.838,1.988,1.564,.497,'#debd8b']]}],
 [20452,8,'-788.7,-92.7/-799,-93.2/1','3ea',shed],[20452,9,'-799,-93.2/-799.3,-79.7/1','3do',outer],[20452,10,'-799.3,-79.7/-799.4,-71.1/1','3do',outer],
 // The narrow end behind the laundry is not the signed glass storefront.
 [20456,7,'-787.1,-49.3/-765.8,-51/3','3dg',{...gym,ledges:[[.507,19.96,9.164,.167,.114]],cap:['barras',6,.565,'#5b5550']}],
 [20456,6,'-786.7,-44.1/-787.1,-49.3/3','3dz',{...gym,upper:[window(.312),[.867,.459,'carbon',1.489,1.92]],cap:['barras',3,.649,'#544f4d']}],
 [20456,5,'-786.4,-39.7/-786.7,-44.1/3','3dz',{...gym,upper:[window(.609),[.115,.433,'carbon',1.489,1.92]],cap:['barras',2,.649,'#544f4d']}],
 [20455,2,'-792.8,-39.2/-793.8,-48.7/1','3dy',{tone:chalk,plain:true,storeys:[1,2.597],
   ground:[[.243,4.608,'lavanda',.039,2.596],[.565,.903,'galon',.046,2.342,'#283736'],[.749,2.275,'galon',.035,2.346,'#243137']],
   dado:['#b5b1a7',2.386,'sillar'],
   ledges:[[.747,4.838,2.449,2.905,.032,chalk,-4.509],[.746,4.886,5.319,.139,.174,'#ae8467',-4.58]],
   patches:[[.763,1.368,3.292,1.361,mint]],
   signs:[[.763,3.378,1.184,1.215,'cerrada',.084],[.763,3.379,1.18,1.215,'barras',.137]]}],
 [20455,3,'-793.8,-48.7/-791.5,-48.8/1','3dz',{...grey,plain:true}],
 [20460,2,'-792.1,-30.4/-792.8,-39.2/2','3dy',{tone:'#c2a287',trim:'#ae8468',finish:'ladrillo',dado:['#dba381',2.687,'mamposteria'],
   ground:[],storeys:[2,7.757],cap:['balaustre',3,.845,'#8f7657'],vases:[[.019,.865],[.52,.865],[.981,.865]],
   patches:[[.291,1.22,4.298,2.396,'#aa6546','ladrillo'],[.751,1.128,4.298,2.396,'#b66f4c','ladrillo']],
   ledges:[[.291,1.34,6.71,.095,.123,'#795639'],[.751,1.326,6.71,.095,.123,'#795639']]}],
 [20460,1,'-787.9,-30.7/-792.1,-30.4/2','3eb',{...outer,cap:['balaustre',2,.806,'#a08055'],finish:'ladrillo'}],
 [20460,4,'-788.2,-39.5/-787.5,-30.7/2','3eb',{...outer,finish:'ladrillo'}],
 [20461,4,'-791.8,-26.9/-792.1,-30.4/1','3eb',{...outer,dado:['#dba381',1.77,'mamposteria'],finish:'pelado',piers:[.223,.832]}],
 [20461,3,'-788,-27.2/-791.8,-26.9/1','3eb',{...outer,finish:'pelado'}],
 [20463,7,'-764.3,-32.7/-762.7,-14.4/2','3dj',{tone:'#f9f4e3',trim:linen,dado:['#d9cdb9',.259],surround:'#d6c6ab',teja:true,eave:.549,
   ground:[[.094,2.265,'portada',.047,2.515],bar(.302,1.277,oak),[.5,1.791,'mallorquina',.071,2.392,'#825336'],
     bar(.704,1.261,oak),[.904,2.248,'gozne',.061,2.513]],
   patches:[[.094,2.188,.268,1.724,oak],[.724,.98,.431,.877,'#d8c6a9','pelado']],
   loggias:[{t:.496,w:17.441,d:1.393,wall:.136,guard:.876,kind:'madera',rail:oak,inside:'#b1967a',lining:'#ad896e',
     bay:6,blind:'nogal',blinds:[['nogal','mallorquina','cerrada','nogal','media','nogal']],beams:[.061,.464,.932]}],
   ledges:[.134,.344,.504,.662,.86].map(t=>[t,.131,3.411,3.068,.023,oak,-.157])}],
 [20463,8,'-762.7,-14.4/-767.2,-14/2','3dt',{...grey,upper:[window(.61)],teja:true}],
 [20463,1,'-775.9,-16.3/-777,-31.4/2','3dm',{...grey,upper:[window(.212),window(.742)],teja:true}],
 [20463,0,'-771.1,-16.7/-775.9,-16.3/2','3dm',grey]
]
