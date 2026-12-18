// Gran Avinguda and the six terraces overlooking Torre Sant Vicent.
// CP 1096. The narrow open ways are for pedestrians. Three different
// garage doors are down the slope. There is NO gate on the property
// line at any of the five openings. Dimensions inside the plot inferred.
const white='#fffdf4',buff='#e4c594',ash='#625e57',grey='#999794'
const brick=[.723,.181,buff,'ladrillo','#e1c59f']
const ring={plot:1096,wall:brick,top:[.511,'corazones',white,.581]}
const post=(u,c=buff,h=1.386)=>[u,.19,h,c,c]
const [a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p]=[
 [-444.1,-180.7],[-444.45,-174.111],[-444.62,-170.688],[-445.621,-151.3],
 [-445.678,-150.2],[-446.7,-131.6],[-446.41,-131.136],[-446.49,-127.692],[-446.9,-127],
 [-447.78,-109.043],[-447.849,-107.826],[-447.861,-107.628],[-448.037,-104.024],
 [-449.1,-84.4],[-448.4,-80.9],[-446.5,-78.7]]
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const ramp=(id,source,a,b,open,depth,drop,sweep=0)=>{
 const w=len(a,b)
 return {id,plot:1096,source,a,b,reserve:depth,wall:[0,.124],entries:[
   {u:w/2,w,open,basement:[depth,drop,sweep,white]}]}
}
const path=(id,source,a,b,depth)=>{
 const w=len(a,b)
 return {id,plot:1096,source,a,b,reserve:depth,wall:[0,.083],entries:[
   {u:w/2,w,pad:[depth,'#bc9185',.008,'ceramica']}]}
}
const alley=(id,source,a,b,x,trees=[])=>({...ring,id,source,a,b,
 piers:Array.from({length:Math.floor(len(a,b)/3.442)},(_,i)=>post(i*3.442+2.55)),
 clipped:[[.144,len(a,b)-.326,.383,x,.525]],trees})
const landing='lazos-'
const side=[.653,.175,'#ecd19f','ladrillo','#edd7b1']
const light=(x,farol=true)=>[x,.226,1.574,buff,farol?ash:buff,farol?'farol':null]
const door=(u,c,strut,w=.976,bow=0)=>({u,w,leaf:'lisa',c,strut,back:c,h:bow?1.171:1.55,
  iron:'espejo',bow,recess:.139,pad:[8.932,'#cd9273',.047,'ceramica']})
const greenway=(id,source,x,z,run=10.4)=>({id,source,plot:1096,a:[x+.03,z-.634],b:[x+.05*run,z-run],
 wall:[.388,.136,buff,'ladrillo'],clipped:[[.031,run-.744,-.156,1.706,.443]]})
export const lazos=[
 {...ring,id:landing+'norte',source:'5bz',a,b,reserve:10.1,piers:[post(2.913),post(6.415,white,1.941)],
   clipped:[[.018,6.192,.243,2.294,.763]],specimens:[[1.028,3.669,3.972,'olivo',1.731]]},
 ramp(landing+'bajada-norte','5ct',b,c,'norte',9.316,2.445,-.102),
 {...ring,id:landing+'dos',source:'5cb',a:c,b:d,reserve:10,
   piers:[post(.105),post(3.683),post(7.384),post(10.994),post(14.791),post(18.073),post(19.303)],
   clipped:[[.149,19.293,.236,2.473,.729]],conifers:[[8.185,15.983,.483,2.617,.593]],
   specimens:[[16.376,1.802,3.913,'yuca'],[17.845,7.151,3.74,'olivo',1.21]],
   numbers:[[19.289,1.321,81,.102]]},
 path(landing+'paso-81','5cv',d,e,41.081),
 alley(landing+'paso-81-izq','5cv',d,[-404,-149.16],2.359,[[12.836,1.516,4.929,'orchard',.979]]),
 alley(landing+'paso-81-der','5cv',[-404.1,-148.05],e,2.076),
 {...ring,id:landing+'tres',source:'5cd',a:e,b:f,reserve:9.57,
   piers:[post(.118),post(3.483),post(7.133),post(10.623),post(14.163),post(18.468)],
   clipped:[[.124,18.483,.219,2.254,.807]],numbers:[[.122,1.298,81,.107,'#334776',white]],
   specimens:[[3.421,2.262,3.592,'olivo',1.337],[1.822,5.076,3.739,'yuca']],
   shelters:[[16.407,4.307,2.213,2.826,2.237,.303,'#dbba89']],
   beds:[['#91a562',[.117,.181],[18.523,.225],[17.182,9.247],[.167,8.52]]]},
 {plot:1096,id:landing+'quiebro',source:'5cu',a:f,b:g,wall:[1.637,.159,white,'viejo']},
 ramp(landing+'bajada-central','5cu',g,h,'lamas',9.575,2.438,-.227),
 {plot:1096,id:landing+'codo',source:'5cu',a:h,b:i,wall:[1.593,.158,buff,'ladrillo']},
 {id:landing+'cuatro',plot:1096,source:'5cf',a:i,b:j,reserve:10.013,
   wall:brick,louvres:[.804,.887,9,'#fafaf5','#d6d5d0',3.63],
   piers:[post(.107),post(3.656),post(7.283),post(10.803),post(14.219),[15.377,.204,1.556,buff,ash,'farol'],post(17.869)],
   entries:[{u:14.793,w:.932,h:1.511,c:'#f5f4ed',leaf:'nervios',back:white,recess:.134,pad:[8.695,'#c99c87',.012,'ceramica']}],
   numbers:[[14.189,1.329,81,.097],[17.857,1.281,83,.109]],boxes:[[14.802,1.167,.271,.039,grey,.109]],
   trees:[[15.926,3.322,5.927,'orchard',1.336]],hedges:[[16.228,17.793,.849,2.574,.815]],
   beds:[['#c9b194',[.097,.277],[17.928,.253],[17.762,9.431],[.288,9.487]]]},
 path(landing+'paso-83','5cy',j,k,40.973),
 alley(landing+'paso-83-izq','5cy',j,[-406.206,-106.673],2.04,[[6.567,1.287,3.875,'orchard',1.102]]),
 {plot:1096,id:landing+'paso-83-pilar',source:'5cy',a:k,b:l,wall:[1.535,.181,buff,'ladrillo']},
 alley(landing+'paso-83-der','5cy',[-406.356,-105.415],[-439.48,-107.335],1.672),
 ramp(landing+'bajada-sur','5cy',l,m,'sur',8.974,2.409,-.167),
 {...ring,id:landing+'cinco',source:'5ch',a:m,b:n,reserve:9.314,
   wall:[.719,.184,'#f8f2de','ladrillo','#e8e0cd'],piers:[.159,3.813,7.633,11.704,15.527].map(u=>post(u,white)),
   clipped:[[.141,18.04,.238,2.121,.758]],
   bands:[[17.113,19.684,.069,1.208,'#efe7dc',-.004,.237]],
   boxes:[[17.76,.742,.901,.658,'#dddad6',-.029,'caja'],[18.936,.842,.846,.915,'#d7d2cb',-.024,'caja']],
   beds:[['#88a655',[.155,.193],[19.433,.197],[18.74,9.269],[.573,8.979]]]},
 {...ring,id:landing+'doblez',source:'5ci',a:n,b:o,clipped:[[.071,3.402,.191,2.134,.751]]},
 {plot:1096,id:landing+'olivo',source:'5co',a:o,b:p,reserve:6.115,wall:side,
   piers:[light(.117,false),light(2.794,false)],
   entries:[{...door(1.462,grey,'#6a6d69',2.409,.481),sections:2,h:1.546,recess:.104,scribed:true,
     pad:[3.944,'#c8af97',.043,'ceramica']}],
   specimens:[[1.648,4.563,4.924,'olivo',2.37]]},
 {plot:1096,id:landing+'retorno',source:'5co',a:p,b:[-445.1,-77.9],wall:side,clipped:[[.052,1.651,.055,2.007,.876]]},

 // The terrace dividers are perpendicular to the actual six houses.
 {plot:1096,id:landing+'pareadas',source:'5cp',a:[-445.1,-77.9],b:[-435.69,-77.46],reserve:10.493,
   wall:side,piers:[light(7.053),light(8.244,false),light(9.331)],
   entries:[door(7.642,'#b1b1a9','#7e7e78',.946),door(8.79,'#898c8b','#545a59',.848)],
   clipped:[[0,6.89,.044,2.104,.879]],boxes:[[6.833,1.017,.204,.281,'#ebe9dc',-.058,'correo']],
   shelters:[[4.283,4.568,3.491,3.452,2.194,.671,'#fffae8','#bdbbb2']],
   specimens:[[5.241,7.272,3.948,'yuca']],
   beds:[['#8fa55f',[.02,.087],[8.119,.09],[7.518,10.017],[.047,9.973]]]},
 {plot:1096,id:landing+'pizarra',source:'5cp',a:[-435.69,-77.46],b:[-431.39,-77.25],reserve:10.056,
   wall:side,louvres:[.738,.982,10,'#969fa3','#64696b',2.185],
   beds:[['#b28e78',[0,0],[4.231,.162],[4.167,9.963],[0,10.033]]]},
 {plot:1096,id:landing+'abanico',source:'5cq',a:[-431.39,-77.25],b:[-421.06,-76.74],reserve:10.421,
   wall:side,piers:[light(.167),light(1.341,false),light(5.169),light(6.394,false),light(9.056),light(10.214,false)],
   entries:[door(.751,'#63855a','#486645',.937),door(5.782,grey,'#585651',.961,.458),
     door(9.631,'#504f49','#383835',.912)],
   boxes:[[1.569,1.02,.242,.303,'#507147',-.084,'correo'],[3.284,.372,.226,.103,'#707a61']],
   clipped:[[1.48,5.02,.024,1.964,.914],[6.533,8.919,.044,2.018,.784]],
   beds:[['#8ba85c',[.122,.141],[10.262,.125],[10.188,10.253],[.084,10.079]]]},
 {plot:1096,id:landing+'malla',source:'5cr',a:[-421.06,-76.74],b:[-416.12,-76.49],reserve:10.127,
   wall:side,piers:[light(3.557),light(4.829,false)],
   entries:[{u:4.193,w:1.004,leaf:'lamasBlancas',back:ash,recess:.221,h:1.704,c:'#b7a083',pad:[5.004,'#d09f7d',.114,'ceramica']}],
   boxes:[[4.181,.643,.239,.052,'#494546',.194]],
   canvas:[[.017,3.476,2,'#416750',1.487,.043,'esparto','#385441']]},
 {plot:1096,id:landing+'morado',source:'5cs',a:[-416.12,-76.49],b:[-407.8,-76],reserve:6.333,
   wall:side,conifers:[[.188,6.934,.415,2.773,.533]],clipped:[[.18,7.362,.117,1.39,.664]],
   vines:[[3.716,7.895,2.75,'#bf378d',1.409],[4.244,7.898,2.283,'#ac338a',1.097]],
   trees:[[5.827,1.756,4.579,'orchard',.817]],bands:[[6.873,8.337,.01,1.429,'#d8c398',.012,.202]]},
 greenway(landing+'primera','5cp',-436.865,-77.489),
 {plot:1096,id:landing+'gris',source:'5cp',a:[-431.184,-77.553],b:[-430.652,-87.597],
   wall:side,louvres:[.73,1.147,11,'#767f89','#5b6468',2.032]},
 greenway(landing+'tercera','5cl',-426.673,-76.919),
 greenway(landing+'cuarta','5cl',-422.335,-76.583),
 {plot:1096,id:landing+'fondo',source:'5cr',a:[-417.52,-76.998],b:[-417.03,-86.927],
   wall:[.271,.124,buff],canvas:[[.037,10.421,5,'#405f49',1.672,.059,'esparto']]}
]
