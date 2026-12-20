const ivory='#f9f4e7',white='#ffffff',ink='#303035',honey='#c49a5e',green='#4f7457',oak='#82513c'
const canada={tone:'#e1dcd4',trim:'#ded7c9',frame:'#cea788',belt:'#bb9676',roofTone:'#bb8b68'}
const base={tone:'#da987b',trim:ivory,frame:ivory,surround:ivory,dado:['#cdb8a1',.803,'liston'],teja:true}
const cream={tone:'#f6edda',trim:ivory,belt:ivory,teja:true}
const wing={tone:'#a76c56',finish:'ladrillo',trim:ivory,frame:'#d8c8bc',belt:ivory,align:[-969.8,-131],courses:[ivory,.046,.326,0]}
const pale={tone:'#e7d0ac',finish:'ladrillo',trim:'#f9edda',frame:'#a59174'}
const bar=(t,w,b=.87,h=2.261)=>[t,w,'carbon',b,h,white,ink]
const stripe=(w)=>[[.5,w,'#dfb89b','ladrillo']]
const shutter=[[.478,1.743,'media']]
const blade=(t,w,b,y=.825)=>[t,w,'media',y,b]
const sierra=(t,w)=>[t,w,'nogal',.102,2.532]
const overhead={...pale,plain:true,ground:[blade(.541,1.559,2.298)],upper:[blade(.533,1.493,2.304)]}
const glass={t:.591,w:1.757,d:1.097,wall:0,guard:0,from:0,to:0,walkIn:true,soffit:.716,
 inside:'#605c56',lining:'#b6aa9d',slots:[],shop:'hotel-canada'}
const archway={w:1.852,depth:4.811,top:2.735,plaster:'#f8f6ee',clay:'#9a563d',awning:'#537895',
 iron:'#3a3b3f',open:[.254,.748],spring:2.147,rise:.243}
const small={...base,teja:false}
const mesh={tone:'#fcf1d9',ground:[],upper:[],trim:'#e2d6c6',plain:true,dado:['#b79d83',1.081,'laja']}
const back={...mesh,dado:['#b79d83',1.081,'laja'],trim:'#b79d83'}
export const tascas=[
 // The city directory, hotel and doorplate agree on La Pau 1. The main
 // entrance is beyond the three grilles on the Sant Tomàs corner.
 [21259,3,'-950,-136.1/-953.1,-136.4/3','2es',{...canada,ground:[],strips:stripe(3.116),
   loggias:[glass],bonnet:[.591,2.121,2.399,.733,1.284,'#e4ded3','#b89855'],
   ledges:[[.591,1.876,2.493,.126,.055,ink],[.305,.084,.013,2.522,.067,ink],[.878,.089,.013,2.522,.067,ink],
     [.166,.352,1.32,.419,.068,'#36528b'],[.166,.315,1.019,.238,.072,'#af9875']],
   numbers:[[.591,2.578,1,.143,white,ink,-.124],[.166,1.415,'H',.202,ivory,null,-.084]],
   upper:[[.483,1.272,'media',.624,2.37]],rails:[[.483,1.346,.119,'barras',honey]],guard:.441}],
 [21260,3,'-953.1,-136.4/-957.9,-136.8/7','2et',{...canada,dado:['#ede7dd',3.24,'sillar'],
   ground:[[.174,.718,'lamas',1.018,1.467,'#736d65'],[.706,1.383,'carbon',.965,2.036]],
   rods:[[.706,1.383,.961,1.061,.193,'#b29563',.142,[]]],strips:stripe(4.812),
   upper:[[.291,1.108,'media',.635,2.37],[.733,1.156,'cerrada',.621,2.38]],
   rails:[[.29,1.276,.098,'barras',honey],[.731,1.284,.103,'barras',honey]],guard:.429,
   ledges:[[.5,4.792,3.048,.153,.443,ivory]],flag:[.92,3.415,.767,2.632,'canada','#da895e']}],
 [21382,8,'-945.7,-135.7/-950,-136.1/3','2ek',{...small,ground:[[.267,1.009,'portada',.043,2.487],bar(.724,1.084,.156,2.336)],
   upper:[[.264,1.143,'nogal',.122,2.455]],slab:'#b97960',rails:[[.272,1.671,.532,'forja',ink]]}],
 [21378,19,'-940.8,-135.3/-945.7,-135.7/2','2el',{...base,ground:[[.251,1.091,'portada',.054,2.504],bar(.743,1.255,1.042,2.072)],
   upper:[[.263,1.194,'nogal',.129,2.335],[.742,1.014,'nogal',.772,2.328]],slab:'#bb7a60',
   rails:[[.262,1.758,.481,'barras',ink]]}],
 // Recessed rooms continue behind these four projecting BU strips.
 [21365,16,'-932.4,-134.6/-937.6,-135.1/5','2el',{...pale,upper:[blade(.292,1.899,2.367),blade(.724,1.509,2.31)]}],
 [21365,15,'-922.6,-133.8/-932.4,-134.6/5','2em',{...pale,dado:['#717665',.753,'cuadro'],surround:'#4f4239',
   ground:[[.147,1.466,'portada',.073,2.48],[.428,2.589,'carbon',.764,2.358,white,'trama'],[.744,2.917,'vitrinas',.71,2.396,white,'trama']],
   upper:[blade(.111,1.347,2.363),blade(.918,1.282,2.374)],
   patches:[[.575,7.441,2.458,.453,'#2d2926']],numbers:[[.656,2.582,'VINUP',.174,ivory,null,-.072]]}],
 [21365,14,'-917,-133.3/-922.6,-133.8/5','2em',{...pale,ground:[[.25,2.024,'vitrinas',.634,2.294,white,'trama'],[.681,1.234,'vidrio',.078,2.546]],
   upper:[[.887,.818,'media']],dado:['#73654c',.638,'travertino'],patches:[[.5,5.538,2.564,.504,'#202024']],
   numbers:[[.406,2.718,'VINUP TONELES',.174,ivory,null,-.079]],strips:[[.897,.841,'#272629',null,0,1]],
   disks:[.35,.838,1.151,1.843,2.272].map((y,i)=>[i%2?.925:.872,y,i%2?.113:.156,ivory])}],
 [21365,13,'-902.7,-132.1/-917,-133.3/5','2en',{...pale,upper:[sierra(.356,1.328),sierra(.568,1.492)],
   rails:[[.468,5.984,.927,'barras',green]],shades:[[.473,5.711,.924,'#528157']]}],
 [21368,4,'-924.5,-133.2/-929.9,-133.7/4','2em',{...overhead,strips:[[.167,1.444,'#e0c397','roseton',0,4]],vent:[.239,2.489]}],
 [21369,4,'-918.8,-132.7/-922.6,-133.1/4','2em',{...overhead,ground:[sierra(.509,1.155)],upper:[sierra(.517,1.154)],rails:[[.512,2.167,.389,'barras',green,0,3]]}],
 [21375,1,'-914.2,-132.4/-917,-132.6/4','2en',{...overhead,ground:[sierra(.508,1.366)],upper:[sierra(.514,1.304)],rails:[[.511,2.752,.341,'barras',green,0,3]]}],
 [21370,4,'-902.7,-131.4/-908.9,-131.9/4','2en',{...overhead,ground:[[.236,1.32,'sol'],[.732,1.403,'media']],upper:[[.224,1.39,'media'],[.729,1.418,'cerrada']]}],
 [20619,3,'-917.2,-126.1/-910.5,-125.5/1','2dt',{tone:ivory,trim:ivory,plain:true,skyTerrace:archway}],
 [20622,1,'-910.5,-125.5/-903.4,-125/2','F5768',{...base,tone:'#f9f4e6',frame:'#deb195',brow:'#e6b38a',upper:[sierra(.236,1.453),sierra(.722,1.457)],
   bows:[[.243,2.136,.508,.187,'trama',1,1,ink],[.723,2.071,.479,.178,'trama',1,1,ink]]}],
 [20616,2,'-921.2,-127/-917.8,-126.7/3','2eu',{...pale,storeys:[4,12.761],upper:[[.327,1.613,'cerrada',.691,2.278],sierra(.817,1.049)],
   rails:[[.795,1.463,.42,'barras',ink]],ledges:[[.788,1.456,3.225,.798,.454,green,.416]]}],
 [20615,6,'-923.3,-126.6/-921.3,-126.4/5','2eu',{...pale,ground:[[.509,1.653,'portada',.04,2.467]],upper:[sierra(.49,1.065)],
   dado:[ivory,3.071],slab:ivory,rails:[[.5,1.923,.401,'barras',ink]]}],
 [20594,1,'-973.5,-131.3/-969.8,-131/5','F5760',{...wing,ground:[bar(.472,2.522,.625,2.431)],dado:['#968473',3.1],upper:[[.424,1.917,'cerrada']]}],
 [20596,1,'-969.8,-131/-967.5,-130.8/5','F5760',{...wing,ground:[[.48,1.644,'vidrio',.081,2.593]],dado:['#928172',3.1],upper:[[.497,1.319,'media']]}],
 [20597,7,'-953.6,-129/-951,-128.8/6','F5760',{...wing,ground:[[.51,1.876,'persiana',.075,2.418]],dado:[ivory,3.071],upper:shutter}],
 // Bad Salzdetfurth. The older shaded view supplies the narrow door
 // and the small timber balusters. Keep the newer use of the barber.
 [20705,8,'-992.8,-117.9/-997.6,-118.3/2','2dy',{...mesh,dado:['#9c8d75',.942,'mamposteria'],numbers:[[.424,1.819,'LAGARTO LAGARTO',.242,ivory,ink,-.089]]}],
 [20705,9,'-997.6,-118.3/-999,-118.4/2','2dy',{...mesh,upper:[[.497,.842,'nogal',.12,2.201]],rails:[[.498,1.346,.393,'madera',oak]]}],
 [20705,10,'-999,-118.4/-1001.7,-118.7/2','2dy',{...mesh,dado:null,patches:[[.154,.837,-.296,1.259,'#b79d83','laja'],[.876,.676,-.296,1.229,'#b79d83','laja']],upper:[[.501,.987,'media',.874,2.147]],
   loggias:[{from:0,to:0,t:.523,d:.427,w:1.117,guard:0,wall:.046,soffit:.816,timber:true,
     slots:[[.502,.991,.055,2.251,'lacado','#5b6d59']]}]}],
 [20705,11,'-1001.7,-118.7/-1003.3,-118.8/2','2dy',back],
 [20705,12,'-1003.3,-118.8/-1005.9,-119.1/2','2eo',back],
 [20706,0,'-1015.2,-119.9/-1018.1,-120.2/3','2dz',{...cream,ground:undefined,rows:[[[.5,1.19,'media',.649,2.365,white,ink]],[]]}]
]
