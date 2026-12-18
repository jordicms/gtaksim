// The gate plates, unlike the address guesses on the panoramas, put the
// even numbers on this side of Oceania. Longitudinal distances follow CP.
const white='#fbfaf5',chalk='#f9f8ef',grey='#564e44',stone='#decdbb'
const a=[-530.8,-135.3],b=[-532.371,-122.624],c=[-533.915,-110.161],d=[-535.479,-97.562]
const at=t=>[c[0]+(d[0]-c[0])*t/12.695,c[1]+(d[1]-c[1])*t/12.695]
const stonework={plot:6205,wall:[.735,.214,stone,'tosca'],top:[1.041,'nervios',white,2.186],pierFinish:'tosca',bond:1.324}
const metal={leaf:'lamasBlancas',c:white,back:'#e6e5e3',h:1.882,recess:.134}
const seam={...metal,leaf:'nervios',strut:'#eeeae5',h:1.789,recess:.144,single:true}
const grate=(u,y=.291)=>[u,y,.361,.268,grey,-.027,'rejilla']
const pillar=(u,w=.423,h=1.189)=>[u,w,h,stone]
export const pergolas=[
 {plot:6205,yard:22324,id:'ocea-8',source:'5bb',a,b,reserve:6.657,
   wall:[.867,.199,chalk],louvres:[.864,1.042,8,'#fafaf5','#ebeae5',2.697],
   piers:[[.192,.357,1.932,white],[3.788,.322,1.937,white],[5.388,.412,1.017,white],
     [9.376,.363,1.076,white],[12.566,.369,1.967,stone]],
   entries:[{...metal,u:2.068,w:3.376,single:true,handle:false,pad:[16.589,'#c4bcb0',.017]},
     {...metal,u:4.513,w:1.105,pad:[6.75,'#bdafa2',.057]},
     {...metal,u:10.969,w:2.796,single:true,handle:false,pad:[7.12,'#ceb7a1',.014]}],
   boxes:[grate(5.493,.126),grate(9.219,.113),[5.467,.699,.267,.274,white,-.074,'correo']],
   numbers:[[5.421,.453,8,.103,white,'#28324c',-.071]],
   carports:[[10.878,1.218,3.487,5.819,2.304,.481,'fabric','#e0d5b9']],
   specimens:[[6.367,2.649,4.471,'poda',1.991]],trees:[[5.768,4.788,2.191,'scrub',.968]],
   beds:[['#c2af96',[.034,.137],[12.716,.076],[12.67,6.376],[.17,6.021]]]},
 {plot:6205,id:'ocea-8-medianera',source:'5ba',a:b,b:[-524.36,-121.37],wall:[1.732,.143,white]},
 {...stonework,yard:22321,id:'ocea-6',source:'5bk',a:b,b:c,reserve:7.813,
   piers:[pillar(.154,.297),pillar(3.883,.686,1.221),pillar(8.244,.993,1.151),pillar(9.982,.636,1.118),pillar(12.273,.429)],
   entries:[{...seam,u:1.932,w:3.262,pad:[6.656,'#cfbda5',.065]},
     {...seam,u:9.198,w:.958,pad:[8.007,'#c4b099',.061]}],
   boxes:[grate(3.884),grate(8.24),[8.245,.849,.472,.062,grey]],
   huts:[[10.98,3.143,1.812,1.412,1.934]],solids:[[10.074,11.886,2.437,3.849]],
   specimens:[[10.934,4.885,4.793,'poda',2.631],[10.752,5.914,4.228,'poda',1.746]],
   beds:[['#d7c3ab',[.09,.132],[12.421,.196],[12.343,8.196],[.041,6.916]]]},
 {plot:6205,id:'ocea-6-seto',source:'5bh',a:c,b:[-505.332,-108.57],wall:[.413,.152,chalk],
   clipped:[[.15,27.56,.078,2.126,.776]],vines:[[.063,2.373,2.27,'#c95771',1.13]],
   trees:[[13.9,1.837,6.758,'orchard',1.49],[17.819,1.989,8.704,'pine',1.006]]},
 {...stonework,id:'ocea-4-calado',source:'5bk',a:c,b:at(3.579),wall:[1.087,.209,stone,'tosca'],
   top:[.788,'nervios',white,2.664],squares:[.638,.344,white],
   piers:[pillar(.222,.423,1.21)],vines:[[.121,2.489,2.053,'#ca4659',1.088]]},
 {...stonework,id:'ocea-4',source:'5bj',a:at(3.579),b:at(5.857),reserve:7.629,
   piers:[pillar(.328,.643,1.129),pillar(1.953,.628,1.231)],
   entries:[{...seam,u:1.143,w:.989,recess:.441,h:2.066,cheeks:2.139,pad:[7.606,'#cbbbab',.024]}],
   bands:[[.021,.651,1.125,1.024,white,-.023,.618],[1.637,2.263,1.216,.952,white,-.028,.617],[.013,2.264,2.093,.165,white,-.013,.717]],
   rusticHat:[-.041,2.326,2.259,.963,[]],
   numbers:[[.314,1.408,4,.087,white,'#343448',-.069]]},
 {...stonework,id:'ocea-4-anillos',source:'5bj',a:at(5.857),b:at(7.929),wall:[1.076,.221,stone,'tosca'],
   top:[.796,'nervios',white,1.977],squares:[.626,.329,white],piers:[pillar(1.729,.625,1.168)],
   boxes:[grate(1.698)],clipped:[[.032,2.057,2.815,1.846,.77]]},
 {...stonework,id:'ocea-4-entrada',source:'5az',a:at(7.929),b:d,reserve:4.472,
   entries:[{...seam,u:2.569,w:3.989,h:1.622,scribed:true,pad:[4.132,'#c4c0af',.012],handle:false,sections:2}],
   piers:[pillar(.304,.539,1.069)],
   beds:[['#c5b495',[.12,.091],[4.626,.114],[4.581,4.01],[.137,4.391]]]},

 // End of the greenhouse. Continue as far as the original corner of
 // the gate above Z = -180, where the generated boundary can resume.
 {plot:6203,id:'palma-12',source:'5be',a:[-525,-182.109],b:[-527.9,-159.3],reserve:10.143,
   wall:[.612,.225,stone,'tosca'],louvres:[.614,1.469,15,white,'#e1e2dd',2.091],
   piers:[pillar(.228,.427),pillar(4.393,1.027,1.173),pillar(8.483),pillar(12.951),pillar(16.352),pillar(17.887),pillar(22.697)],
   entries:[{...metal,u:2.14,w:3.397,h:1.723,handle:false,recess:.277,pad:[11.121,'#d7bfac',.024]},
     {...metal,u:14.499,w:2.657,h:2.037,recess:.163,pad:[8.146,'#d1bba4',.023]},
     {...metal,u:17.127,w:1.089,h:1.779,recess:.398,pad:[12.401,'#dab8a1',.054]}],
   pierFinish:'tosca',numbers:[[17.879,.943,12,.112,'#34384e','#f6f1ea',-.054]],
   bands:[[.396,3.855,1.728,.348,white,.136,.092],[16.555,17.716,1.814,.257,white,.117,.086]],
   palms:[[19.269,4.145,8.295,.728],[21.609,6.294,6.448,.695]],
   specimens:[[18.131,7.715,3.919,'yuca']],
   carports:[[10.143,.589,10.891,8.627,2.268,1.128,'glass','#bbbcaf']],
   beds:[['#d8ceb6',[.16,.201],[22.869,.1],[22.735,8.694],[.083,7.397]],
    ['#88ac65',[18.351,.393],[22.69,.448],[22.618,20.44],[18.827,20.444]]]}
]
