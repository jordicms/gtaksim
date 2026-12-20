// The long white roof on the street side is a carport. The terracotta
// ridge belongs to the home behind it and carries two narrow stacks.
const white='#fbfaf3',cream='#eedfc8',rust='#a45b42',ochre='#d5bc8c'
const wall={tone:white,plain:true,trim:cream,ground:[],align:[-73.5,195.1]}
export const tableros=[
 [22054,0,'-82,203.1/-87.4,199.8/1','8cf',{...wall,whole:[6,4,-82.6,191.8],shelter:{
   points:[4,5,0,1],n:2,top:2.435,fall:-.051,tilt:.118,metal:white,colour:white}}],
 [22055,0,'-66.7,199.2/-67.7,200.9/1','8cf',{...wall,whole:[4,2,-74.5,196.8],rest:wall}],
 [22056,0,'-66.7,199.2/-73.5,195.1/1','F6178',{...wall,whole:[4,2,-66.4,183.6],rest:wall,
  patches:[[.5,7.77,2.857,.394,rust]]}],
 [22056,1,'-73.5,195.1/-66.4,183.6/1','8cf',{...wall,
  ground:[[.174,1.022,'nogal',.063,2.33],[.388,1.619,'cerrada',.863,2.31,ochre],
    [.713,1.628,'cerrada',.889,2.31,ochre]],
  surround:cream,ledges:[[.5,14.355,3.124,.326,.456,rust]],
  rafters:[.612,white,'#8e4839',.698],
  ridge:[7.97,1.632,3.99,.65,'#d19469',null,1.961,.129],
  flues:[[.419,4.026,1.994,.352,white,'huecos'],[.772,4.017,1.997,.326,white,'huecos']]}],
 [22056,2,'-66.4,183.6/-59.6,187.7/1','8ce',{...wall,ledges:[[.489,8.544,3.116,.332,.341,rust]]}]
]
