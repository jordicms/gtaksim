const lime='#f9f8f2',sand='#cdbda8',black='#302d31',iron='#463c36',cream='#ede1c5'
const plaster='#ebe2d3',dark='#967f67',cap='#b4a38c'
const quoins=(t,n,w,lo,hi,c=lime)=>Array.from({length:n},(_,i)=>[t,w,lo+(hi-lo)*i/n,(hi-lo)/n-.034,.081,c])
const trim=(t,w,y,c)=>[[t,w,y,.143,.162,c],[t,w,y+.146,.041,.19,c]]
const axes=[.184,.532,.846]
const side=(x,i)=>[x,i===1?2.176:1.381,i===1?.696:.134,'forja',black]
const band=(x,w,y,h,d)=>[x,w,y,h,d,lime]
const coral='#dea68e',pink={tone:coral,trim:lime,teja:true,frame:lime,surround:lime,brow:lime,
  dado:['#dad7d1',.664]}
const town=(t,i,w)=>({...pink,upper:[[t,1.211,'cerrada',.408,2.465]],
  patches:[[.5,w,5.936,.124,'#cb9277']],rails:[[t,1.194,.127,'forja',cream]],
  ledges:[band(.5,w,5.851,.087,.134),...(i===0?[]:quoins(i<0?.062:.941,12,.314,.774,6.182))]})
export const aldabas=[
 // The newer signage and shop doorway stay in front of this wall.
 [20537,1,'-888.4,-123.6/-880.3,-122.9/2','F5746',{tone:'#c7bca9',trim:lime,frame:lime,slab:lime,brow:lime,dentils:11,teja:true,
   upper:axes.map(t=>[t,1.124,'cerrada',.128,2.181]),rails:axes.map(side),
   ledges:[...trim(.5,8.118,3.126,lime),...quoins(.029,6,.426,3.297,6.134),...quoins(.971,6,.426,3.297,6.134),
    ...axes.map(t=>band(t,.144,5.652,.266,.084))],
   brackets:[[.438,3.291,.633,lime],[.626,3.291,.633,lime]],sign:[.533,6.041,.242,.235,'flor']}],
 [20540,1,'-880.3,-122.9/-871.3,-122.1/2','F5747',{tone:'#ded6c9',trim:cap,dado:[sand,.928,'laja'],teja:true,
   ground:[[.07,1.032,'portada',.031,2.397,'#aba29a'],[.237,1.369,'mallorquin',.192,2.583,dark,iron],
     [.522,2.662,'cuatro',.029,2.765,'#c7aa86'],
     [.849,1.374,'mallorquin',.188,2.597,dark,iron]],
   upper:[.186,.525,.848].map(t=>[t,1.282,'mallorquin',.124,2.289,'#846f61']),rails:[.186,.525,.848].map(side),
   ledges:[...trim(.5,9.033,3.067,cap),...trim(.5,9.033,5.697,plaster),[.523,2.731,2.823,.132,.107,sand],[.507,8.82,3.012,.041,.128,'#aa875a']],
   signs:[[.184,6.12,.274,.164,'rejilla'],[.525,6.071,.254,.258,'ojo'],[.845,6.12,.274,.164,'rejilla']]}],
 // CP5717 is a neighbouring house. The shop remains at its own door.
 [20459,10,'-764.5,-35.2/-764.3,-32.7/2','F5717',{...town(.587,-1,2.516),residence:'elies-reja',ground:[[.563,1.291,'media',.847,2.587,lime,cream]]}],
 [20459,9,'-764.8,-38.6/-764.5,-35.2/2','F5717',{...town(.51,0,3.401),residence:'elies-zaguan',ground:[[.508,2.446,'arco',.029,2.837,'#805e50']]}],
 [20459,8,'-765,-41.7/-764.8,-38.6/2','3ey',{...town(.372,1,3.093),residence:'elies-casa',
   ground:[[.314,1.302,'media',.854,2.61,lime,cream],[.765,.871,'nogal',.035,2.556,lime,cream]]}]
]
