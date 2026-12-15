// A hotel is split into many narrow cadastral volumes. Keep their wall
// and roof finishes coherent at street level, in flight and in the skyline.
// Use the first vertex and ring size, so reordering sectors is harmless.
const rings={
 barraques:['-378.2,1564.5/16'],
 bersoca:['-406.2,1598.9/8','-410.2,1606/5','-411.4,1619.4/4','-405.1,1623.1/15',
  '-395.3,1596.4/8','-410.8,1608.4/5','-399,1610.8/4','-407.1,1602.4/5',
  '-392.5,1609.2/4'],
 montreal:['-325.9,1599/4','-325.9,1599/7','-338.5,1593.2/5','-313,1598.8/17',
  '-301.3,1605.1/4','-308.5,1599.8/9','-312.6,1597.4/5','-301.3,1605.1/7',
  '-335.2,1578/7','-305.3,1600.5/15','-297.2,1588.3/4','-328.3,1574.6/4',
  '-310.1,1583.8/4','-296.9,1586.9/5'],
 bonaire:['-390.3,1794.2/9','-399.3,1805.3/18','-399.9,1806.1/14','-389.6,1793.4/10',
  '-400.6,1806.9/8','-387.2,1796.5/4','-354.2,1823.3/4','-371.4,1801.8/4',
  '-343.8,1824.2/9','-339.1,1810.4/11','-341.1,1816.4/4','-351.3,1820.2/4'],
 orange:['-584.2,1767.9/31','-599.8,1758.9/16','-586.5,1766.4/4','-585.4,1764.4/38',
  '-581.2,1759.6/17','-572.5,1753.8/25','-584.3,1744.9/12','-528,1731/8',
  '-535,1735/22','-520.8,1713.5/19','-588,1693.8/12','-588.7,1674.5/4',
  '-528,1731/7','-518.1,1732.2/12','-522.5,1715.5/12','-517.7,1729.1/4',
  '-527.9,1711.8/8'],
 consum:['-420.2,1764.6/6','-420.2,1764.6/4'],
 opera:['-448.9,1311.7/41','-449.8,1286.4/36'],
 serviverd:['-466,1597/4'],
 forn:['-215.3,1026.3/4'],
 pistas:['mas-dels-frares'],
 box:['gorilla-box-benicassim']
}
const paint={
 barraques:['#fff8ed','#c5a275'],
 bersoca:['#fffbf6','#dbc8b9',0],
 montreal:['#ffebc6','#bd7250',0],
 bonaire:['#dc7954','#b76746',0],
 orange:['#fff5ce','#d4b28d',0],
 consum:['#dce0db','#b6b9b8',null,6.53],
 opera:['#edece5','#f6f2e7',null,6.4],
 forn:['#b35b45','#aa5937'],
 serviverd:['#f2eddb','#cecec6',null,5.46],
 pistas:['#415d9c','#315192',null,6.36],
 box:['#38393b','#565758']
}
const signatures=new Map()
for(const [name,keys] of Object.entries(rings)){
 const [body,roof,band,minimum]=paint[name]
 const group={body,roof,band,minimum}
 for(const key of keys)signatures.set(key,group)
}
export function hotelFinish({p,id}){
 const [x,z]=p[0]
 if(x< -615||x> -200||z<960||z>1836)return
 return signatures.get(id||p[0]+'/'+p.length)
}
