// The white return on Lleida is the curved outer wall of the school.
// The recess and two smaller service doors belong to different streets.
const orange='#cd7856',sill='#a69d86',warm='#cabb9f',light='#e1ddce',alum='#827e77'
const grey='#bfbeb8',glass='#334755',shade='#4b4d45',coal='#656665'
const blank=tone=>({tone,plain:true,ground:[],upper:[],roofTone:'#cfc8bc'})
const level=[-680.1,-273.7]
const greyWall=blank(grey),stone={...blank(warm),finish:'sillar'}
const room={...blank(orange),classroom:'south'}
const square=(width,y)=>({...greyWall,patches:[[.5,width,y,width,glass]],ledges:[[.5,width+.105,y-.036,.046,.078,light]]})
const frame=(tone,w)=>({...blank(tone),ledges:[[.5,w,3.717,.132,.157,light]]})
export const aulas=[
 [22548,0,'-687.7,-271.9/-687.6,-274.1/1','32g',{...stone,align:level,domestic:true,storeys:[1,4.234],whole:[73,12,-660.6,-280.4,26,-679,-294.4,46,-649.9,-282.1,69,-680.2,-268.4],rest:greyWall}],
 [22548,5,'-678.2,-277.2/-659,-276.1/1','32g',{...blank(glass),patches:[[.5,18.922,.676,3.032,'#6c777b','luna']]}],
 [22548,17,'-658.5,-284.5/-677.8,-285.5/1','32d',{...blank(glass),patches:[[.5,18.802,.624,3.015,'#657780','luna']]}],
 [22548,23,'-686.6,-291.7/-684,-294.1/1','32d',{...stone,ground:[[.42,1.129,'liston',.023,2.425,coal]],surround:alum}],
 [22548,24,'-684,-294.1/-679,-293.8/1','32d',{...stone,ground:[[.738,1.307,'luna',.013,2.405,'#6b736f']],surround:alum}],
 [22548,25,'-679,-293.8/-679,-294.4/1','32d',stone],
 [22548,26,'-679,-294.4/-658.1,-293.3/1','32d',{...room,classroom:'north'}],
 // Pairs of small reveals in the otherwise blank, curved end.
 [22548,39,'-652,-289.3/-651.6,-288.7/1','32e',square(.311,1.814)],
 [22548,40,'-651.6,-288.7/-651.2,-288/1','32e',square(.424,1.348)],
 [22548,43,'-650.7,-286.5/-650.4,-285.4/1','32e',square(.334,1.696)],
 [22548,45,'-650.2,-284/-649.9,-282.1/1','32e',square(.473,2.134)],
 [22548,47,'-649.8,-281/-649.7,-279.1/1','32e',square(.333,1.547)],
 [22548,50,'-649.8,-275.5/-650,-274.3/1','32e',square(.471,1.462)],
 [22548,52,'-650.1,-273.1/-650.4,-271.6/1','32e',square(.311,1.843)],
 [22548,68,'-659.5,-267.3/-680.2,-268.4/1','32f',room],
 [22548,69,'-680.2,-268.4/-679.9,-272.4/1','32g',stone],
 [22548,70,'-679.9,-272.4/-683.7,-272.6/1','32au',{...stone,ledges:[[.5,3.903,2.946,.175,3.448,'#5e5853'],[.5,3.934,3.605,.102,2.44,alum,2.305]]}],
 [22548,71,'-683.7,-272.6/-683.8,-271.7/1','32g',stone],
 [22548,72,'-683.8,-271.7/-687.7,-271.9/1','32au',{...stone,trim:light,finish:null,
   loggias:[{from:0,to:0,walkIn:true,guard:0,t:.507,w:3.37,d:1.817,soffit:1.113,lining:'#98886e',inside:'#303335',
     slots:[[.487,3.094,-.25,3.225,'vidrio','#536872']],posts:[[.068,.115,.187]]}],
   ledges:[[.5,4.186,2.946,.175,1.356,'#5e5853'],[.5,4.211,3.733,.119,.872,alum,.745],[.117,.106,2.993,.797,.866,alum,.742]],
   patches:[[.5,3.717,3.245,.668,'#b5ac99','sillar']]}],
 // Upper box above the entrance and the garden.
 [22545,0,'-689.5,-274.2/-689.4,-276.3/2','32g',{...blank(orange),whole:[18,7,-677.6,-288.1,14,-678.4,-274.7],rest:blank(orange),
   align:level,domestic:true,storeys:[2,6.943]}],
 [22545,1,'-689.4,-276.3/-688.8,-287.7/2','32g',{...blank(orange),finish:'ladrillo',upper:[[.434,6.128,'persiana',.745,2.504,'#d7d4cb']],
   ledges:[[.434,6.319,4.039,.213,.437,shade],[.434,6.314,5.968,.212,.375,shade],
     [.166,.144,4.147,1.829,.374,shade],[.704,.144,4.147,1.829,.374,shade]]}],
 [22545,4,'-686.8,-289.6/-679.3,-289.2/2','32d',frame(orange,7.396)],
 [22545,9,'-677.9,-283.9/-679.1,-283.9/2','32d',blank(orange)],
 [22545,14,'-678.4,-274.7/-680,-274.8/2','32f',frame(orange,1.511)],
 [22545,16,'-680.1,-273.7/-687.6,-274.1/2','32g',{...blank(orange),finish:'ladrillo',ledges:[[.5,7.423,6.756,.127,.097,orange]]}],
 [22546,0,'-689.4,-276.3/-689.6,-276.3/1','32g',{...blank(orange),whole:[4,3,-688.8,-287.7],rest:blank(orange),align:level,storeys:[1,3.56]}],
 [22546,1,'-689.6,-276.3/-689,-287.7/1','32g',{...blank(warm),ground:[[.213,2.72,'galeria',.067,2.63,glass],[.73,3.39,'galeria',.21,2.707,glass]],
   ledges:Array.from({length:7},(_,i)=>[.714,3.887,.884+i*.225,.078,.157,'#aa7854'])}],
 [22547,0,'-678.1,-278.9/-679.4,-279/1','32d',{...blank(orange),whole:[4,2,-679.1,-283.9],rest:blank(orange),align:level,storeys:[1,3.754]}]
]

// Multiples of the same tile, not a texture per school window. The
// three projecting concrete sun-breakers still read at medium distance.
export function classroom({panel,slab},{length:w,height:h},low,side,far){
 const head=h-1.837,step=w/25
 panel(orange,0,low,0,w,h-low)
 panel(sill,0,low,.012,w,.343-low)
 panel(shade,0,head,.026,w,h-head)
 const colours=['#efeee2','#426697','#28395b','#465842']
 const pattern=side==='south'?[[1,2,3],[2,4,0],[4,3,1],[9,1,1],[10,4,0],[13,2,3],[17,4,2],[18,1,0],[21,3,0],[24,4,1]]:
   [[0,2,0],[2,4,3],[4,3,1],[6,1,0],[9,4,2],[11,2,1],[15,1,0],[17,3,1],[19,4,2],[22,2,1],[23,4,0]]
 for(const [x,j,i] of pattern)panel(colours[i],(x-12)*step,.35+j*.386,.036,step-.014,.371)
 if(!far){
   for(let j=0;j<5;j++)panel('#99513b',0,.345+j*.386,.032,w,.016)
   for(let j=1;j<25;j++)panel('#a05942',(j-12.5)*step,.343,.031,.013,head-.343)
 }
 const n=19
 for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5)
   panel(light,x,head+.062,.069,w/n-.033,.893)
   panel(side==='north'?'#9ca8a7':j%5===1?'#516265':'#3c494c',x,head+.115,.082,w/n-.142,.785)
 }
 for(let i=0;i<3;i++)slab(i===2?sill:'#c4bca7',0,head+.86+i*.409,w,.129,.413)
 for(const x of [-.491,-.321,-.254,.223,.384,.491])
   slab(sill,w*x,head,.145,1.832,.503)
}
