import {blank,pane} from '../../parcelasB3/casas.js'
import {house} from '../../parcelasB4/casas.js'
import {fourPitch,twoPitch} from '../../parcelasB4/oeste/piezas.js'

// Avinguda de Ferrandis Salvador. Garden fronts come from street and
// cadastral photographs; the sea fronts, never photographed, repeat the
// openings of the same house and are marked as estimates in the record.
const lime='#f7f4eb',white='#fbfaf5',wood='#6e4430',sand='#cdb68c',iron='#4b4d50',navy='#3c62a0'
const low={...blank(lime),plain:false,trim:white,teja:true,eave:.487}
const tiled={...low,eave:.313,dado:['#b3a48f',.413,'mamposteria']}
const flat={...blank(lime),plain:false,trim:white,cap:['ático',0,.287,lime]}
const red={...flat,dado:['#a8685a',.487,'mamposteria']}
const shut=(t,w=1.187)=>pane(t,w,'mallorquina',.813,2.187,wood)
const louvre=(t,w)=>pane(t,w,'lamas',.713,2.387,wood)
const bar=(t,w=1.413)=>pane(t,w,'media',1.087,2.187,white,'#e4e3dd')
const blue=(t,w=1.013)=>pane(t,w,'mallorquina',.813,2.187,navy)
const brick=L=>({...blank(sand),plain:false,trim:white,finish:'ladrillo',ledges:L?[[.5,L+.613,2.987,.287,.587,white]]:[]})
const porch=(t,w)=>({t,w,d:1.813,from:0,to:0,wall:.187,guard:.813,kind:'barras',rail:white,lining:lime,inside:'#d9d2c3',soffit:.413,relative:true,
 slots:[[.31,w*.37,.213,2.287,'mallorquina',wood],[.75,w*.33,.187,2.387,'ladrillo','#8a5a42']]})

// CP 6011 and 6012 · numbers 18 and 20. One white house split in two, low
// tiled hips and a recessed porch with a brown brick panel by the avenue.
export const pareja18=[
 [21528,6,'-129.5,211.2/-129.8,218.3/1','58aa',{...house([7,0,-129.8,218.3,3,-139.5,217.8],lime,[1,3.187],[-147.6,217.4],{},low),...low,ground:[pane(.21,1.413,'mallorquina',.487,2.287,wood)],loggias:[porch(.66,3.413)]}],
 [21528,5,'-147.3,210.4/-129.5,211.2/1','F6011',{...low,ground:[shut(.13),shut(.37),shut(.63),shut(.87)],hip:fourPitch([7.013,0,0,17.813],1.187,'#b99274',.587)}],
 [21528,4,'-147.6,217.4/-147.3,210.4/1','F6011',{...low,ground:[shut(.31),shut(.71)]}],
 [21528,0,'-129.8,218.3/-132.5,218.1/1','F6011',{...low,ground:[shut(.5)]}],
 [21528,1,'-132.5,218.1/-136.8,217.9/1','F6011',{...low,ground:[pane(.5,1.187,'portal',.06,2.387,wood)]}],
 [21530,7,'-137.1,224.8/-147.3,224.3/1','58ab',{...house([8,0,-147.3,224.3,4,-139.7,223.9],lime,[1,3.187],[-147.6,217.4],{},low),...low,ground:[shut(.17),shut(.5),shut(.83)],hip:fourPitch([6.913,5.713,0,10.213],1.187,'#b99274',.587)}],
 [21530,6,'-136.8,217.9/-137.1,224.8/1','58ab',{...low,ground:[pane(.71,1.513,'mallorquina',.487,2.287,wood)],loggias:[porch(.31,3.013)]}],
 [21529,1,'-153,224/-152.7,217.2/1','F6012',{...house([9,0,-147.3,224.3,4,-139.5,217.8],lime,[1,3.187],[-147.6,217.4],{},low),...low,ground:[shut(.31),shut(.71)]}],
 [21529,0,'-147.3,224.3/-153,224/1','F6012',{...low,ground:[pane(.5,1.087,'portal',.06,2.287,wood)]}],
 [21529,2,'-152.7,217.2/-147.6,217.4/1','F6012',{...low,ground:[shut(.5)]}]
]

// CP 6177 · number 19. Pale brick between white slabs that project on every
// side, brown louvres and a terrace over an open-work base.
export const ladrillo19=[
 [22053,4,'-89.3,216.4/-89.1,213.1/1','F6177',{...house([14,0,-81.8,223.9,7,-80.6,216],sand,[1,3.313],[-89.3,216.4],{},brick(0)),...brick(3.31),ground:[louvre(.5,1.413)]}],
 [22053,5,'-89.1,213.1/-82.2,213.4/1','F6177',{...brick(6.91),ground:[louvre(.29,1.613),louvre(.71,1.613)]}],
 [22053,6,'-82.2,213.4/-80.6,216/1','F6177',{...brick(3.05),ground:[louvre(.5,1.213)]}],
 [22053,9,'-77.9,216.9/-71,213/1','F6177',{...brick(7.93),ground:[pane(.29,1.087,'portal',.06,2.387,wood),louvre(.71,2.413)]}],
 [22053,10,'-71,213/-66.9,220.7/1','58pn',{...brick(8.72),ground:[pane(.31,2.813,'galeria',.187,2.487,white),pane(.73,2.413,'galeria',.187,2.487,white)],rails:[[.5,8.413,1.213,'barras','#b9bcbc',0,0]]}],
 [22053,11,'-66.9,220.7/-74.9,225.2/1','58pn',{...brick(9.18),ground:[pane(.29,2.413,'galeria',.187,2.487,white),louvre(.73,1.813)]}],
 [22053,13,'-76.1,223.1/-81.8,223.9/1','58pn',{...brick(5.76),ground:[louvre(.5,1.813)]}],
 [22052,1,'-89.8,223.4/-89.3,216.4/1','F6177',{...house([6,0,-81.8,223.9,3,-88.4,216.6],sand,[1,3.313],[-89.3,216.4],{},brick(0)),...brick(7.02),ground:[pane(.27,1.087,'portal',.06,2.387,wood),louvre(.71,2.413)]}],
 [22052,0,'-81.8,223.9/-89.8,223.4/1','58pn',{...brick(8.02),ground:[louvre(.27,1.613),pane(.69,2.413,'galeria',.187,2.487,white)]}]
]

// CP 6176 · number 21. White villa with a round stair tower, grilles over
// strip windows and a lower wing and terrace towards the beach.
export const villa21=[
 [22050,3,'-105.2,239.3/-102.2,235.1/3','F6176',{...house([13,0,-99.1,240.7,6,-100.7,234],lime,[3,7.087],[-105.2,239.3],{},flat),...flat,rows:[[bar(.5,2.613)],[bar(.5,2.613)]],ground:[pane(.5,1.013,'portal',.06,2.287,white)]}],
 [22050,5,'-101.8,234.6/-100.7,234/3','F6176',{...flat,upper:[bar(.5,.913)]}],
 [22050,6,'-100.7,234/-99.1,233.8/3','F6176',{...flat,upper:[bar(.5,1.187)]}],
 [22050,9,'-97.4,235/-97,235.9/3','F6176',{...flat,upper:[bar(.5,.813)]}],
 [22050,12,'-97.3,238.1/-99.1,240.7/3','58pn',{...flat,upper:[bar(.5,1.613)]}],
 [22048,5,'-110,247.1/-105.2,239.3/2','58ad',{...house([12,0,-103,256.7,6,-105.2,239.3],lime,[2,6.213],[-105.2,239.3],{},flat),...flat,ground:[bar(.23),pane(.5,1.187,'portal',.06,2.387,white),bar(.77)],upper:[bar(.23),bar(.71)]}],
 [22048,4,'-113.3,253.3/-110,247.1/2','58ad',{...flat,ground:[bar(.5,2.013)],upper:[bar(.5,1.613)]}],
 [22048,3,'-115.5,257.7/-113.3,253.3/2','58ad',{...flat,upper:[bar(.5,1.613)]}],
 [22048,2,'-108.2,261.4/-115.5,257.7/2','58ad',{...flat,ground:[bar(.29),bar(.71)],upper:[bar(.29),bar(.71)]}],
 [22048,9,'-99.1,240.7/-94.9,243.8/2','58ad',{...flat,upper:[bar(.5,1.613)]}],
 [22048,10,'-94.9,243.8/-101,253/2','58pn',{...flat,upper:[pane(.23,2.013,'galeria',.187,2.387,white),pane(.71,2.813,'galeria',.187,2.387,white)]}],
 [22048,1,'-105.1,255.7/-108.2,261.4/2','58pn',{...flat,upper:[pane(.5,2.013,'galeria',.187,2.387,white)],ground:[pane(.5,2.013,'galeria',.187,2.387,white)]}],
 [22049,4,'-93.3,245/-99.2,253.8/1','58pn',{...house([7,0,-101.2,257.6,3,-94.9,243.8],lime,[1,3.107],[-105.2,239.3],{},flat),...flat,cap:['balaustre',6,.913,white],loggias:[{...porch(.5,9.413),d:1.613,posts:[[.33,.213],[.67,.213]]}]}],
 [22049,5,'-99.2,253.8/-101,257.1/1','58pn',{...flat,ground:[bar(.5,1.413)]}],
 [22049,3,'-94.9,243.8/-93.3,245/1','58pn',{...flat,ground:[]}],
 [22051,9,'-83.3,230.2/-88.2,237.5/1','58pn',{...house([10,0,-88.2,237.5,5,-92.4,229.4],lime,[1,2.687],[-88.2,237.5],{},flat),...flat,ground:[pane(.29,2.013,'galeria',.187,2.187,white),pane(.71,2.013,'galeria',.187,2.187,white)]}],
 [22051,4,'-90.5,231.7/-92.4,229.4/1','F6176',{...flat,ground:[bar(.5,1.187)]}],
 [22047,0,'-124.3,290.1/-124.4,289.8/1','F6176',{...house([32,16,-121.1,288.7,11,-122.3,287.8],'#cfc7b5',[1,2.387],[-124.3,290.1],{},blank('#cfc7b5')),tone:'#cfc7b5'}]
]

// CP 6005 · number 25. White one-storey pavilions over a red stone base,
// pyramid skylights and terraces above the beach.
export const pabellones25=[
 [21500,9,'-147.7,309.8/-136.8,312.8/1','F6005',{...house([29,0,-141.5,321.8,14,-139.8,299.2],lime,[1,3.187],[-138,320.8],{},red),...red,ground:[pane(.23,1.613,'media',.813,2.287,white),pane(.59,1.213,'portal',.06,2.387,white),pane(.83,1.213,'galeria',.187,2.387,white)]}],
 [21500,13,'-138.9,308.9/-139.8,299.2/1','F6005',{...red,ground:[pane(.29,1.413,'persiana',.813,2.287,white),pane(.71,1.413,'persiana',.813,2.287,white)]}],
 [21500,4,'-154,323/-152.3,316.7/1','58ag',{...red,ground:[pane(.29,1.187,'media',.813,2.287,white),pane(.71,1.187,'media',.813,2.287,white)]}],
 [21500,6,'-150.9,317.1/-150.2,313.7/1','F6005',{...red,ground:[pane(.5,1.187,'portal',.06,2.387,white)]}],
 [21500,8,'-148.8,314/-147.7,309.8/1','F6005',{...red,ground:[pane(.5,1.613,'persiana',.813,2.287,white)]}],
 [21500,14,'-139.8,299.2/-136.1,298.6/1','F6005',{...red,ground:[pane(.5,1.413,'media',.813,2.287,white)]}],
 [21500,17,'-132,299.3/-130.8,308.1/1','58pn',{...red,ground:[pane(.27,2.413,'galeria',.187,2.387,white),pane(.73,2.413,'galeria',.187,2.387,white)]}],
 [21500,0,'-141.5,321.8/-148.1,319.9/1','F6005',{...red,ground:[pane(.29,1.413,'media',.813,2.287,white),pane(.71,1.813,'galeria',.187,2.387,white)]}],
 [21500,3,'-151.1,323.8/-154,323/1','F6005',{...red,ground:[pane(.5,1.187,'media',.813,2.287,white)]}],
 [21504,6,'-129.7,323.2/-131.4,329.6/2','58pn',{...house([8,0,-140.7,327,4,-138,320.8],lime,[2,6.187],[-138,320.8],{},red),...red,ground:[pane(.29,2.013,'galeria',.187,2.387,white),pane(.71,2.013,'galeria',.187,2.387,white)],upper:[pane(.5,3.613,'galeria',.187,2.387,white)],rails:[[.5,5.813,1.013,'barras',white,1,1]]}],
 [21504,7,'-131.4,329.6/-140.7,327/2','58pn',{...red,ground:[pane(.29,1.613,'galeria',.187,2.387,white),pane(.71,1.613,'media',.813,2.287,white)],upper:[pane(.29,1.613,'media',.813,2.287,white),pane(.71,1.613,'media',.813,2.287,white)]}],
 [21504,1,'-142.7,326.5/-141.5,321.8/2','58pn',{...red,upper:[pane(.5,1.413,'media',.813,2.287,white)]}],
 [21504,4,'-138,320.8/-131,322.8/2','58pn',{...red,upper:[pane(.29,1.413,'media',.813,2.287,white),pane(.71,1.413,'media',.813,2.287,white)]}],
 [21504,3,'-141,319.9/-138,320.8/2','58pn',{...red,upper:[pane(.5,1.187,'media',.813,2.287,white)]}],
 [21501,7,'-130,319.2/-131,322.8/1','58pn',{...house([8,0,-131,322.8,4,-136.2,317],lime,[1,3.187],[-138,320.8],{},red),...red,ground:[pane(.5,2.413,'galeria',.187,2.387,white)]}],
 [21502,3,'-128.8,314.5/-129.9,318.7/1','58pn',{...house([4,0,-129.9,318.7,2,-131.3,313.9],lime,[1,3.187],[-138,320.8],{},red),...red,ground:[pane(.5,2.813,'galeria',.187,2.387,white)]}],
 [21502,2,'-131.3,313.9/-128.8,314.5/1','58pn',{...red}],
 [21503,0,'-135.6,344.7/-136.8,348.5/1','58pn',{...house([8,4,-147.9,348.8,3,-140.7,352.4],lime,[1,2.887],[-143.5,348],{},red),...red,ground:[pane(.5,2.013,'galeria',.187,2.287,white)]}],
 [21503,1,'-136.8,348.5/-138.2,353.7/1','58pn',{...red,ground:[pane(.5,2.813,'galeria',.187,2.287,white)]}],
 [21503,7,'-142.1,342.9/-135.6,344.7/1','F6005',{...red,ground:[pane(.31,1.187,'portal',.06,2.287,white),pane(.71,1.413,'media',.813,2.187,white)]}],
 [21503,5,'-147.1,346.1/-143.5,348/1','F6005',{...red,ground:[pane(.5,1.413,'media',.813,2.187,white)]}]
]

// CP 6004 · number 27. White gabled house with blue frames; the plot and
// its houses are closed as a whole although they cross Z = 360.
export const hastiales27=[
 [21499,1,'-164,369.7/-173.7,368.8/3','58aj',{...house([9,0,-163.8,369.7,4,-168.7,358.4],lime,[3,9.113],[-168.7,358.4],{},tiled),...tiled,ground:[blue(.27),blue(.71)],rows:[[blue(.27),blue(.71)],[blue(.41,.513),blue(.59,.513)]],ridge:twoPitch([10.813,0,0],1.713,'#c98a62',.387)}],
 [21499,2,'-173.7,368.8/-172.8,358/3','58aj',{...tiled,ground:[blue(.19),blue(.5),blue(.81)],rows:[[blue(.19),blue(.5),blue(.81)],[blue(.31),blue(.71)]]}],
 [21499,7,'-163.3,365.1/-163.4,366.1/3','58aj',{...tiled,rows:[[],[]]}],
 [21499,5,'-162.8,358.9/-162.9,360.6/3','58aj',{...tiled,rows:[[blue(.5,.713)],[blue(.5,.713)]]}],
 [21499,6,'-162.9,360.6/-163.3,365.1/3','58pn',{...tiled,rows:[[blue(.5)],[blue(.5)]]}],
 [21499,8,'-163.4,366.1/-163.8,369.7/3','58pn',{...tiled,rows:[[blue(.5)],[blue(.5)]]}],
 [21498,0,'-168.7,358.4/-168.2,352/2','58aj',{...house([4,2,-162.2,352.6],lime,[2,5.887],[-168.7,358.4],{},tiled),...tiled,upper:[blue(.31,.813),blue(.71,.813)]}],
 [21498,1,'-168.2,352/-162.2,352.6/2','58aj',{...tiled,upper:[blue(.31),blue(.71)]}],
 [21498,2,'-162.2,352.6/-162.8,358.9/2','58pn',{...tiled,ground:[pane(.5,2.413,'galeria',.187,2.387,navy)],upper:[blue(.31),blue(.71)]}],
 [21497,7,'-169.6,347/-161.8,347.6/1','58aj',{...house([12,0,-172.8,358,6,-170.1,351.9],lime,[1,3.113],[-168.7,358.4],{},tiled),...tiled,ground:[blue(.23),blue(.71)]}],
 [21497,6,'-170.1,351.9/-169.6,347/1','58aj',{...tiled,ground:[blue(.5,.913)]}],
 [21497,0,'-172.8,358/-172.4,354.3/1','58aj',{...tiled,ground:[pane(.5,1.013,'portal',.06,2.287,'#7b6a4c')]}],
 [21497,8,'-161.8,347.6/-162.2,352.6/1','58pn',{...tiled,ground:[pane(.5,2.013,'galeria',.187,2.387,navy)]}],
 [21496,2,'-159.1,360.9/-159.5,365.4/1','58pn',{...house([5,0,-163.3,365.1],lime,[1,2.887],[-168.7,358.4],{},tiled),...tiled,loggias:[porch(.5,3.413)]}],
 [21496,1,'-162.9,360.6/-159.1,360.9/1','58pn',{...tiled,ground:[blue(.5)]}],
 [21495,3,'-161.1,365.3/-161.5,369.9/1','58pn',{...house([5,0,-163.8,369.7,2,-163.3,365.1],lime,[1,2.887],[-168.7,358.4],{},tiled),...tiled,ground:[blue(.5,1.413)]}],
 [21495,4,'-161.5,369.9/-163.8,369.7/1','58pn',{...tiled,ground:[]}],
 [21494,1,'-178.1,370.3/-173.2,372.3/1','58aj',{...house([4,0,-179.6,374.1,2,-173.2,372.3],lime,[1,2.813],[-179.6,374.1],{},tiled),...tiled,ground:[pane(.31,1.013,'portal',.06,2.187,'#7b6a4c'),blue(.71)]}],
 [21494,3,'-173.7,376.6/-179.6,374.1/1','58aj',{...tiled,ground:[]}],
 [21494,0,'-179.6,374.1/-178.1,370.3/1','58aj',{...tiled,ground:[]}]
]
