// Torre Sant Vicent from Tirant to Oceania. The plot with the occupied
// chalet and the open lot share the same two deep-red crossbars. The
// curved section is a different screen without an underlying white wall.
const salt='#fffdf3',cap='#97614c',rail='#89443c',iron='#363643'
const mesh=[1.183,'alambre','#4f4940',1.23],net={top:mesh,noRim:true,stiles:[2.89,'#695441',.038]}
const hedge=[.653,.257,salt,'viejo','#ba6b42']
const cord=[.657,.24,salt,'viejo','#946954']
const corner=[-691.1,-95.9],stop=[-686.5,-90.6]
const arc=[corner,[-690.9,-94.1],[-690.2,-92.6],[-689,-91.5],[-687.2,-90.8],stop]
const railPier=u=>[u,.407,1.391,salt,cap]
const redRun=(start,end,n)=>{
 const posts=Array.from({length:n+1},(_,i)=>start+(end-start)*i/n)
 return {piers:posts.map(railPier),rails:posts.slice(1).map((u,i)=>[posts[i]+.162,u-.163])}
}
const bend=[[-550.5,-83.3],[-548.6,-83.6],[-547.1,-84.4],[-545.5,-86.1],[-544.8,-87.5],[-544.5,-88.9]]
export const viento=[
 {id:'solar-lona',plot:6214,source:'4s',a:[-689.8,-119.7],b:corner,wall:hedge,...net,reserve:6.23,
   entries:[{u:7.511,w:3.706,h:1.757,leaf:'alambre',c:'#6d6354',strut:'#695541',sections:2,recess:.077,
     pad:[2.216,'#aa947c'],mid:[.82,.044,'#695541']}],
   canvas:[[.082,5.641,3,'#40ab72',.921,.083],[9.379,20.596,5,'#3470ee',1.047,.204]],
   conifers:[[22.313,23.88,.655,2.447,.633]],
   trees:[[1.671,3.349,3.687,'scrub',.538],[3.177,1.795,2.68,'scrub',.672],[21.965,1.008,8.448,'cypress',.891]]},
 ...arc.slice(1).map((b,j)=>({id:'solar-curva-'+j,plot:6214,source:'4p',a:arc[j],b,wall:hedge,...net,
   conifers:[[0,Math.hypot(b[0]-arc[j][0],b[1]-arc[j][1]),.645,[2.494,2.155,2.433,2.226,2.48][j],.627]]})),
 {id:'solar-cipreses',plot:6214,source:'4b',a:stop,b:[-626.4,-87.3],reserve:21.093,
   ...net,wall:hedge,conifers:[[0,17.625,.565,2.646,.735,[[.75,1.973],[4.048,4.956]]],
     [17.408,36.73,.515,2.582,.713,[[29.613,30.321]]],[36.614,59.622,.613,2.503,.69,[[39.762,40.751]]]],
   vines:[[5.846,8.515,2.233,'#bc7a93',1.44],[8.788,9.198,2.14,'#dc9bad',.68]],
   trees:[[1.164,.591,2.36,'cypress',.722],[10.732,.723,3.824,'cypress',.63],[27.739,.737,3.056,'cypress',.657],
     [38.033,.894,3.652,'cypress',.639],[54.651,.716,2.637,'cypress',.761]],
   beds:[['#948656',[.118,.262],[59.926,.262],[59.33,26.424],[1.53,27.631]]]},
 // In between is the playground across from the pool (public).
 {id:'verja-pico',plot:6212,yard:22349,source:'4m',a:[-595.3,-85.7],b:[-567,-84.2],reserve:19.61,
   wall:cord,...redRun(5.689,28.112,6),railColour:rail,
   entries:[{u:3.719,w:3.309,leaf:'liston',h:1.403,peak:.516,recess:2.008,c:'#6a6771',back:iron,strut:'#393438',
     cheeks:1.413,pad:[2.209,'#d7ad84',0,'ceramica']}],
   bands:[[.013,.387,.55,.872,salt],[1.17,2.066,.612,.84,salt],[1.162,2.069,1.452,.06,cap]],
   boxes:[[5.702,1.058,.169,.21,'#a69b83'],[6.39,.138,.495,.253,'#887e67',-.035,'rejilla']],
   clipped:[[.074,1.745,.423,1.848,.891],[1.063,1.686,1.433,1.871,4.726]],
   conifers:[[.036,1.786,.588,2.157,.531]],vines:[[.321,1.881,1.945,null,.859]],
   trees:[[1.02,1.864,2.69,'scrub',.487],[1.23,2.676,2.325,'scrub',.566],[1.164,3.376,2.877,'scrub',.527],
     [1.01,4.52,2.66,'scrub',.53],[1.111,5.714,3.378,'scrub',.471],[1.089,9.349,9.467,'orchard',.581],
     [6.284,5.697,2.157,'scrub',.81],[8.336,5.788,3.862,'orchard',.811],
     [9.551,8.833,2.796,'orchard',.594],[6.865,10.927,3.292,'scrub',.651],
     [17.013,9.073,10.89,'pine',.771],[26.123,3.736,6.314,'orchard',.856],[24.11,9.49,8.257,'pine',.619],
     [27.065,19.079,5.852,'pine',.741],[10.341,13.119,1.424,'scrub',.713]],
   palms:[[15.026,4.517,3.665,.905],[16.706,4.856,7.914,.951],[22.432,2.796,2.64,.901]],
   beds:[['#7c9850',[.021,.18],[28.056,.164],[27.838,28.291],[.271,28.132]],
     ['#ba9776',[2.066,.034],[5.385,.034],[8.701,13.793],[5.757,13.803]],
     ['#a88a6e',[6.147,10.61],[13.477,12.683],[13.881,13.803],[6.439,12.086]]]},
 {id:'separacion-verde',plot:6212,source:'4i',a:[-567,-84.2],b:[-564.8,-113.1],
    wall:[.119,.083,'#967f64'],canvas:[[0,28.978,11,'#57b763',1.82,.141]]},
 {id:'verja-solar',plot:6236,source:'4l',a:[-567,-84.2],b:bend[0],reserve:19.73,
   wall:cord,piers:[3.192,6.466,9.731,13.017,16.321].map(railPier),railColour:rail,
   rails:[[0,3.027],[3.364,6.298],[6.633,9.565],[9.898,12.852],[13.187,16.169]],
   trees:[[5.523,1.588,2.141,'orchard',.742],[9.114,4.489,1.048,'scrub',.827],[12.181,19.227,1.386,'scrub',.624]],
   beds:[['#a4a15b',[.445,.331],[16.416,.342],[22.72,6.35],[23.913,28.032],[.033,28.184]]]},
 ...bend.slice(1).map((b,j)=>({id:'oceania-malla-'+j,plot:6236,source:'4k',a:bend[j],b,
   wall:[0,.086],canvas:[[0,Math.hypot(...b.map((v,k)=>v-bend[j][k])),1,'#6dad61',1.782,.057,'brezo','#807f7d']]})),
 {id:'oceania-listones',plot:6236,source:'4aj',a:bend.at(-1),b:[-542,-112],reserve:5.72,
   wall:cord,...redRun(.219,22.991,6),railColour:rail,trees:[[20.722,1.754,4.219,'orchard',.741],[18.073,1.246,3.544,'scrub',.548]]}
]
