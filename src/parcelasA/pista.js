const bone='#f4e3bf',wire='#444744',off='#fbfbf6',plain='#d2c8a9'
const west=[-447.5,-23.5],court=[-432.4,-22.7],east=[-363,-19.2],corner=[-448.8,-63.1]
const edge=[-364.3,-63.9],open=[0,.091]
const tennis={
 plot:1082,wall:[.963,.178,bone],top:[.533,'ovalos',off,.588],noRim:true,
 mesh:['tenis',wire,.548,2.733,2.146],
 bands:[[0,34.315,1.494,.052,bone,.001,.192],[.23,34.075,3.669,.024,wire,.101,.027],
   ...Array.from({length:17},(_,j)=>[.265+j*2.114,.312+j*2.114,1.485,2.29,wire,.128,.047])],
 piers:Array.from({length:9},(_,j)=>[.385+j*4.181,j===0?.767:.486,1.514,bone])
}
const box=(l,r,s,t)=>[[l,s],[r,s],[r,t],[l,t]]
const islands=[[1.426,9.496,1.114,8.658],[13.615,22.657,1.213,7.134],[25.182,31.261,1.261,7.206]]
// From the corner to the service aisle. The land inside the low
// trimmed hedges is disjoint. The paths in between stay walkable.
const planters=(l,r,s,t)=>[
 [l,r,s,.492,.514,.006],[l,r,t-.514,.531,.514,.006]]
const cross=(l,r,s,t)=>[[l,l+.527,s+.097,.491,t-s-.317,-.137],[r-.527,r,s+.097,.491,t-s-.317,-.137]]
const shrubs=islands.flatMap(args=>[...planters(...args),...cross(...args)])
const stops=shrubs.map(([l,r,s,,w])=>[l,r,s,s+w])
const gravel=[[9.998,17.114,1.077,8.498],[.281,5.482,1.21,9.078]]
const beds=gravel.flatMap(args=>[...planters(...args),...cross(...args)])
const over=gravel.map(([l,r,s,t])=>[l,r,s,t])
export const pista=[
 {...tennis,id:'tenis-ovalo',source:'5ee',a:west,b:[-446.4,10.8]},
 {plot:1082,id:'tenis-interior',source:'5eg',a:[-431.4,10.1],b:[-433.1,-22.7],
   wall:[.241,.097,'#bbad93'],top:[3.294,'tenis','#50524a',2.437],stiles:[2.297,wire,.048]},
 {plot:1082,id:'tenis-fondo',source:'5es',a:court,b:west,
   wall:[1.493,.19,'#ebdfce','viejo'],top:[2.167,'tenis',wire,1.948],stiles:[2.348,wire,.057]},
 {plot:1082,id:'tenis-parking',source:'5ep',a:east,b:court,wall:[1.497,.173,'#e6dbc5','viejo'],
   conifers:[[1.116,26.546,-1.318,2.416,.522],[31.622,52.651,-1.078,2.315,.517]],
   clipped:[[.15,27.086,-2.116,1.12,.876,-.13],[31.901,54.807,-1.439,1.14,.822,-.16]],
   solids:[[.14,27.114,-2.082,-.072],[31.896,54.604,-1.247,-.13]],
   palms:[[10.39,3.207,7.993,.491]]},
 {plot:1083,id:'super-gran',source:'5ec',a:corner,b:west,wall:open,rooted:true,reserve:10.648,
   beds:[['#c8bca7',...box(.186,39.329,.082,10.25)],...islands.map(([l,r,s,t],i)=>[i===2?'#ddd7c0':'#93995f',...box(l,r,s,t)])],
   clipped:shrubs,solids:stops,
   specimens:[[4.538,4.627,6.742,'suelta',2.638],[20.187,4.844,5.487,'suelta',1.958],
      [28.174,4.257,4.012,'suelta',.931]]},
 {plot:1083,id:'super-pasillo',source:'5es',a:[-447.5,-23.51],b:[-433.37,-22.798],
   wall:open,rooted:true,reserve:5.478,clipped:[[1.339,13.4,.225,1.037,1.248,-.12]],
   solids:[[1.341,13.459,.297,1.416]],beds:[['#bcb8ac',...box(.114,14.116,.315,5.341)]]},
 {plot:1083,id:'super-carga',source:'5es',a:[-433.587,-28.6],b:[-433.337,-22.944],
   wall:[2.075,.193,'#eee9df'],entries:[{u:2.273,w:4.295,h:2.032,leaf:'lamasBlancas',back:'#ced3d3',c:off,
   recess:.114,strut:off,sections:2,scribed:true}],boxes:[[1.784,1.062,.236,.361,off,.042,'alarma']]},
 {plot:1083,id:'super-esquina',source:'5ea',a:[-420.2,-66.741],b:[-444.4,-68],
   wall:open,rooted:true,reserve:10.643,specimens:[[15.578,6.913,5.461,'suelta',2.031]],
   beds:[['#c2b9ae',...box(.132,19.147,.175,9.633)],['#89855b',...box(3.603,16.817,5.853,8.832)]]},
 {plot:1083,id:'super-lunas',source:'5eq',a:[-390.5,-65.2],b:[-420.2,-66.741],wall:open,reserve:1.817,
   beds:[['#b6ada2',...box(.057,29.609,.096,1.786)]]},
 {plot:1083,id:'super-tornos',source:'5ek',a:edge,b:[-390.5,-65.2],wall:open,reserve:43.9,
   rooted:true,clipped:beds,solids:[...over,[5.518,5.912,1.318,8.374],[9.635,9.951,1.242,8.662],[17.138,17.44,1.268,8.67]],
   entries:[{u:7.774,w:3.707},{u:19.682,w:4.451}],
   specimens:[[1.572,4.052,7.216,'suelta',2.831]],
   beds:[['#a8a499',[.107,.194],[-3.457,44.38],[23.614,43.621],[26.183,.147]],
          ['#777575',...box(5.762,9.751,.176,10.92)],['#827f78',...box(17.264,21.781,.176,11.06)],
          ...over.map(args=>['#e4ded1',...box(...args)])]}
]
