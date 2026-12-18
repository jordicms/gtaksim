// Mossén Elies and the first bend of Torre Sant Vicent. The 3D solar
// arrays sit on the two roof patches also visible from the street.
const white='#fffef6',wood='#563932',iron='#363433',stone='#eddbba'
const mica={tone:'#f5e3bb',trim:'#f9e6ce',frame:stone,ground:[],teja:true,eave:.376}
const garden={tone:'#f0d7b6',trim:white,ground:[],belt:'#fbf2ee'}
const bar=(t,w=1.2)=>[t,w,'vidrio',.875,2.227,white,iron]
const pool={tone:'#ead6b4',trim:'#f1e7ce',ground:[],plain:true}
export const villas=[
 [22175,3,'-777.4,-164.8/-778.7,-173.4/2','3cs',{...mica,ground:[bar(.101,1.08),[.47,1.65,'nogal',0,2.466],bar(.858,1.16)],
   upper:[[.126,.817,'mallorquina',.889,2.192,wood],[.894,.825,'mallorquina',.889,2.192,wood]],
   tribune:[.502,5.067,1.068,3,wood],solar:[[.528,1.236,6,2,1.089,1.104]]}],
 [22175,4,'-778.7,-173.4/-774.3,-174.2/2','3cx',{...mica,upper:[[.653,1.267,'nogal']],rails:[[.653,1.811,.599,'forja',iron]],ledges:[[.653,1.743,5.475,.089,.256,wood]]}],
 [22175,5,'-774.3,-174.2/-774.5,-175.5/2','3cx',{...mica}],
 [22175,7,'-774.3,-175.5/-766.3,-176.8/2','3cx',{...mica,upper:[[.753,.318,'cerrada',1.366,2.122]],flues:[[.21,1.677,.736,.316,stone,'#584235']]}],
 [22175,2,'-772.6,-165.6/-777.4,-164.8/2','3ce',{...mica,upper:[[.363,1.112,'nogal']],ground:[bar(.362)]}],
 [22175,1,'-772.5,-164.7/-772.6,-165.6/2','3ce',{...mica}],
 [22174,3,'-768.2,-147.4/-768.4,-148.6/2','3cu',{...garden}],
 [22174,2,'-766,-135.6/-768.2,-147.4/2','3cu',{...garden,frame:white,ground:[bar(.092,.937),bar(.253,.691),bar(.472,1.813),bar(.8,1.084)],
   upper:[[.067,1.154,'vidrio',.845,2.063],[.666,.434,'carbon',.805,2.49,white,'#4e4b46'],
     [.862,.763,'media',.12,2.305,white,iron]],
   loggias:[{t:.367,w:4.758,d:1.481,bay:2,guard:1.054,kind:'rombos',rail:white,inside:'#b29073',lining:'#cfae8c',
     blind:'mallorquina',blinds:[['carbon','cerrada']]}],
   rails:[[.863,1.101,.103,'rombos',white]],
   ledges:[[.55,9.886,5.948,.121,.471,white],[.687,5.167,6.263,.328,.085,stone]],
   pipes:[.558,.974],flues:[[.92,2.452,1.146,.453,stone],[.965,5.426,.939,.349,stone]],
   solar:[[.381,.91,8,2,1.022,1.472]]}],
 [22174,1,'-765.5,-132.4/-766,-135.6/2','3cu',{...garden}],
 [22174,0,'-754.8,-134.4/-765.5,-132.4/2','3cv',{...garden,ground:[bar(.813,1.2)],upper:[[.683,1.102,'media']],
   loggias:[{t:.263,w:4.597,d:1.022,guard:0,bay:2,inside:'#af8669',blind:'media'}],
   ledges:[[.263,4.637,5.959,.158,.542,white]]}],
 [22803,0,'-764.49,-125.37/-765.77,-132.35/1','3cv',{...pool,ground:[bar(.581,.73)],pitch:[.914,5.169,.563,'#f3d9b8'],
   flues:[[.563,1.57,1.683,.732,white,'#9b795a']]}],
 [22803,2,'-760.68,-133.301/-759.4,-126.31/1','3cv',pool],[22803,3,'-759.4,-126.31/-764.49,-125.37/1','3cv',pool],
 // The sunny opening is behind a closed fence. Leave the street
 // plaque high on its masonry lintel, keeping its original way ID.
 [22358,1,'-726.1,-95.8/-731,-94.9/1','3cm',{...pool,storeys:[1,3.073],pitch:[.976,9.964,0,'#e2bc95'],
   flues:[[.477,.741,1.188,.655,stone,'#9f7753'],[.516,7.303,1.172,.595,stone,'#886a4e']],
   loggias:[{t:.435,w:2.259,d:1.906,from:0,walkIn:true,wall:.059,guard:0,bay:0,inside:'#5e372a',lining:'#75543e',soffit:.619},
     {t:.776,w:.847,d:1.536,from:0,walkIn:true,wall:.061,guard:0,bay:0,inside:'#7d5039',lining:'#705139',soffit:.648}],
   patches:[[.627,.394,.153,2.118,'#bb7c51','ladrillo']],
   shades:[[.418,2.421,.694,white,0,0]],ledges:[[.413,2.678,2.67,.077,.256,white]]}],
 [22358,0,'-727.9,-105.6/-726.1,-95.8/1','3cz',{...pool,ground:[[.219,2.98,'media',.85,2.28]],shades:[[.219,3.38,1.471,white,0,0]]}],
 [22358,2,'-731,-94.9/-732.8,-104.7/1','3cl',pool]
]
