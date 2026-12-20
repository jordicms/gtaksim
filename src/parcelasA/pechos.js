// The corner display cases open to Barberà. A change of business at
// ground level should not change these jambs or the occupied floors.
const iron='#353636',milk='#fdf7e9',blue='#6a858b',white='#ffffff',ink='#464749'
const coat={tone:'#f9f4e7',trim:milk,teja:true}
const sill=[.936,2.252,white,iron]
const doors=[[.278,1.126,'cerrada',.139,2.456],[.724,1.122,'cerrada',.14,2.452]]
const rail=[[.276,1.78,.53,'forja',iron],[.724,1.327,.104,'barras',iron]]
const cases=[.664,.791,.92]
export const pechos=[
 [19878,1,'-977,-77.4/-962.5,-76.1/2','2do',{...coat,trim:blue,surround:blue,frame:blue,
   ground:[[.083,1.105,'carbon',.103,2.382],...cases.map(t=>[t,1.435,'vitrinas',.411,2.506])],
   patches:[[.146,.422,1.174,.552,milk,'chapa'],...cases.map(t=>[t,.314,2.728,.29,white,'flor'])],
   displays:[[1,'#eed0a0','#b57444'],[2,'#d7dbc5','#44606a'],[3,'#e1c0ae','#925449']],
   piers:[.989],upper:[[.102,.743,'carbon',.861,1.785],[.183,.731,'carbon',.861,1.785]],
   ledges:[...cases.map(t=>[t,1.77,2.591,.129,.19,blue]),[.5,14.55,5.931,.097,.192,blue]]}],
 [19879,4,'-961.5,-76/-958.1,-75.7/1','2dp',{tone:'#eee9d9',trim:milk,plain:true,ground:[],patches:[[.634,.518,.841,.758,'#646057','rejilla']]}],
 [19880,0,'-958.1,-75.7/-953.7,-75.3/2','2dp',{...coat,finish:'pelado',ground:[],upper:[[.61,.948,'carbon',.867,2.136]]}],
 [19871,3,'-978.8,-53.1/-978.4,-59.4/2','F5565',{...coat,teja:false,upper:[.173,.501,.835].map(t=>[t,.976,'carbon',.582,2.472]),
   fins:[.027,.968,32,3.737,2.987,.289,'#916843',.071],ledges:[[.5,6.293,3.476,.171,.312,milk]]}],
 [19883,1,'-944.9,-74.4/-939.2,-73.8/2','2dq',{tone:'#f1e9d8',frame:blue,trim:blue,brow:blue,slab:blue,belt:blue,piers:[.018,.98],teja:true,
   upper:[[.282,1.224,'vidrio',.115,2.488],[.728,1.173,'vidrio',.132,2.468]],
   rails:[[.281,2.27,.494,'forja',ink],[.726,1.294,.096,'barras',ink]],
   patches:[[.562,.316,3.522,.338,white,'flor']]}],
 [19886,4,'-939.2,-73.8/-934.6,-73.5/2','F5571',{...coat,ground:[[.298,1.964,'arco',.054,2.671],[.782,1.261,'nogal',...sill]],
   upper:[[.304,1.202,'nogal',.106,2.52]],frame:'#f2eade',patches:[[.777,.59,4.212,.412,'#b17859','ladrillo']],
   rails:[[.311,2.021,.535,'forja',iron]],dado:['#bcaf98',.662,'sillar']}],
 [19887,6,'-934.6,-73.5/-929,-73/1','F5572',{tone:milk,trim:milk,plain:true,ledges:[[.5,5.58,3.047,.138,.215]]}],
 [19896,1,'-918.8,-72.2/-914.1,-71.8/2','F5575',{...coat,tone:'#dfc39d',frame:milk,curls:milk,belt:milk,dado:['#8f8980',.79,'sillar'],
   upper:doors,rails:rail,ground:[[.275,1.285,'portada',.095,2.638],[.724,1.182,'media',...sill]]}],
 [20628,1,'-915.8,-80/-920.8,-80.5/2','F5771',{tone:'#d38f73',trim:milk,surround:milk,frame:milk,piers:[.023,.975],belt:milk,
   ground:[[.323,2.476,'arco',.032,2.722],[.798,1.336,'carbon',...sill]],
   upper:doors,rails:rail,cap:['balaustre',4,.797,milk],dado:['#b8a795',.412,'sillar'],
   patches:[[.916,.284,3.635,.284,white,'flor']]}],
 [20518,0,'-903,-32.9/-902.6,-36.4/3','2ef',{tone:'#eee0c7',trim:milk,dado:['#8e6246',1.217,'cuadro'],surround:milk,frame:milk,
   ground:[[.239,1.051,'nogal',.857,2.316,white,iron],[.711,1.182,'portada',.077,2.547]],
   rows:[[[.318,.932,'media'],[.761,.814,'cerrada']],[]]}]
]
