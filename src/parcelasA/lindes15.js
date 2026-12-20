// The previously modelled enclosure and west shopfront are retained.
// The back of the restaurant opens east, between two pergolas.
// Dimensions along the avenue, then into the plot towards the sea.
const cocoa='#554336',reed='#caa16c',green='#4e8880',blue='#6ea6ae',white='#e9e3ce'
const n=(length,f)=>Array.from({length},(_,i)=>f(i))
const roof=(l,r,s,t,n,rafters)=>({points:[[l,s],[r,s],[r,t],[l,t]],n,top:3.242,
  rafters,colour:rafters?reed:'#e2d6c3',metal:cocoa})
const dining=(x,d,m)=>n(m,i=>[x,d+i*2.554,i%2?green:blue])
const lamps=(x,d,m)=>n(m,i=>[x,d+i*2.554,3.185,.621+.077*(i%3)])
const terrace={id:'habanero-15',plot:6179,source:'8ck',a:[-59.3,150],b:[-73.2,175.4],wall:[0,.081],
 // The continuation of the open public footpath is clear of these
 // handrails, as is the passage from the shop to the public pavement.
 walkway:[9.633,2.234,3.119,9.273,12.827,.457,3,.384],
 canopies:[roof(7.857,15.637,31.803,39.173,3,28),roof(7.857,15.637,39.211,42.609,1),
   roof(17.042,26.346,27.762,37.973,4,36),roof(17.042,26.346,38.017,42.774,2)],
 dining:[...dining(9.827,33.106,4),...dining(13.517,33.106,4),...dining(19.153,29.011,5),...dining(24.238,29.011,5)],
 baskets:[...lamps(9.827,33.106,3),...lamps(13.517,33.106,3),...lamps(19.153,29.011,4),...lamps(24.238,29.011,4)],
 festoons:[[7.986,15.524,39.172,3.073,.289,9],[17.165,26.187,37.977,3.073,.244,11]],
 umbrellas:[[9.256,44.871,2.638,1.638,white],[24.711,44.985,2.781,1.754,white]],
 trees:[[15.717,5.578,8.981,'pine',.553],[15.396,10.172,9.538,'pine',.597]],
 palms:[[5.885,27.603,8.315,.676]],
 specimens:[[6.471,4.379,2.371,'pala'],[6.456,6.124,2.676,'pala'],[6.824,8.141,2.538,'pala'],
 [11.501,4.56,2.686,'pala'],[11.867,6.73,2.317,'pala'],[12.409,8.396,2.781,'pala'],
 [11.691,11.622,2.356,'pala'],[6.315,32.542,1.987,'pala'],[6.329,33.928,1.84,'pala'],
 [6.481,36.178,2.093,'pala'],[27.664,29.127,2.23,'pala'],[27.753,31.013,2.352,'pala']],
 // Service cabinet and the two planters below the narrow-leaved trees.
 beams:[[26.877,.827,.504,1.109,35.943,4.542,'#3f8074'],
   [26.871,.955,1.075,.079,35.943,4.633,'#edd3ae'],[26.419,.066,.192,.076,35.97,4.516,cocoa],
   [14.469,.668,.657,1.313,2.418,.564,white],[14.469,.716,1.323,.085,2.418,.608,cocoa],
   [6.536,.736,.274,.677,6.33,5.912,'#e1d3ac'],[11.883,.674,.266,.728,8.207,8.131,'#dfd2ad'],
   [6.454,.589,.379,.84,34.401,5.365,white],[27.637,.673,.329,.781,30.592,4.516,cocoa]],
 solids:[[26.403,27.343,33.628,38.267],[9.152,9.361,44.76,44.983],[24.607,24.814,44.877,45.096],
  [14.13,14.803,2.131,2.706],[6.121,6.95,3.354,9.289],[11.523,12.305,4.149,12.246],
  [6.124,6.743,31.711,37.143],[27.29,27.969,28.322,32.85]],
 beds:[['#c8baa1',[5.934,1.127],[15.774,1.087],[14.64,13.053],[6.427,24.426]],
 ['#c5bca4',[7.741,30.661],[16.096,31.706],[16.31,26.967],[27.813,27.396],[27.657,42.903],[7.818,42.759]]],
 reserve:14.577}
export const lindes15=[terrace]
