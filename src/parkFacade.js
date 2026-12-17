// The long frontage next to the Torreón. Its rhythm and paint can be
// reused on a matching residential wall without carrying an entrance.
export const parkFacade={width:41.106,bays:10,levels:9,depth:1.526,rail:'#2e3031',
 cloth:'#c94833',wall:'#f1e5c7',start:3.576,step:3.129}
export const parkWing=b=>b?.levels===10&&b.p.length===4&&
 b.p[0].join(',')==='-49.2,55.8'&&b.p[1].join(',')==='-90.5,63.6'
export const twinFacade={width:11.023,x:-2.418,bays:3,levels:10,wall:'#fffaf0',
 rail:'#514a47',slab:'#f2d5a5',cloth:'#e5cbaa',depth:.987,alternate:3}
export const twinWing=b=>b?.levels===11&&b.p.length===5&&
 b.p[2].join(',')==='-409.3,392.6'&&b.p[3].join(',')==='-410,381.4'
export function foldedShade(i,j,alternate=0){
 const q=(i*17+j*11+alternate)%13
 const open=q===6||q===4||q===1||q===7||q===11||q===0
 return {q,length:open?q===11?1.266:q===4?.878:q===0?.146:.568:0}
}
