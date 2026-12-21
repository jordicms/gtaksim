import {blank,pane} from '../parcelasB3/casas.js'
import {house,rail,shade,chalk} from './casas.js'

// The porch is recorded as a separate single-storey BU. The high space
// is open. Do not generate intermediate windows or an extra floor over it.
const pin=[-552.2,116],brick='#d7b29a',ochre='#e4cfab',glass='#eeeada',shadeGrey='#dbd6ca'
const classical={
 rest:{continuation:true},enclosed:true,
 colonnade:{classic:true,width:.739,depth:.756,n:3,centres:[.091,.284,.716,.909]}
}
const face={...blank(brick),domestic:true,frame:chalk,trim:chalk,finish:'ladrillo'}
const side={...face,cap:['balaustre',2,.809,chalk],ledges:[[.5,2.448,6.187,.284,.127,chalk]]}
const returning={...side,ledges:[[.5,5.257,6.187,.284,.127,chalk]]}
const wing=w=>({...face,cap:['balaustre',2,.809,chalk],
 upper:[shade(.496,1.574,glass,.128,2.294)],
 guard:.616,rails:[rail(.496,1.649,.073,chalk,'balaustre',1,1)],
 ledges:[[.494,w,5.593,.108,.122,ochre],[.499,w,6.106,.266,.181,chalk],[.498,w,6.394,.173,.307,shadeGrey]],
 patches:[[.5,w-.069,5.639,.562,chalk]]})
const north=wing(4.209),south=wing(4.113)
const central=(x,w)=>pane(x,w,'vidrio',.508,2.58,chalk)
const atrium={...face,surround:chalk,
 ground:[pane(.501,2.497,'portal',.236,2.893,'#795443')],
 upper:[central(.409,.919),central(.5,1.243),central(.591,.919)],
 patches:[[.5,3.499,3.586,2.533,chalk]],
 overlays:[[.5,3.456,4.421,.087,chalk],[.5,3.456,5.518,.061,chalk],
   ...[.389,.427,.474,.526,.573,.611].map(t=>[t,.054,3.821,2.057,chalk])],
 // Three fields of dark modules visible on the orthophoto. Leave the
 // central lightwell clear. Their electrical layout is not documented.
 solar:[[.504,2.777,5,1],[.128,6.412,3,1],[.807,6.586,3,1]]
}
const square={...side,upper:[pane(.438,.731,'vidrio',1.193,1.976,chalk)]}
const terrace={...face,upper:[pane(.458,2.388,'media',.114,2.392,chalk)],
 rails:[rail(.497,4.105,4.163,chalk,'balaustre',1,1)]}
const stream={...face,partyTop:3.331,groundOnly:false,ledges:[[.5,5.108,6.037,.389,.166,chalk]],
 upper:[pane(.334,1.344,'carbon',1.016,2.236,chalk),pane(.624,1.393,'media',1.016,2.236,chalk)]}
const round={ground:[],finish:'ladrillo',cap:['balaustre',2,.658,chalk]}
export const villaTramuntana=[
 [21081,11,'-555.6,109.4/-555.1,122.3/2','42al',house([19,17,-566.7,121.6,4,-567.7,106.8],brick,[2,6.593],pin,atrium)],
 [21081,0,'-571.5,125.9/-572.4,126/2','42cs',face],
 [21081,1,'-572.4,126/-573.5,108.6/2','42cs',{...face,ledges:[[.5,17.521,6.226,.298,.191,chalk]]}],
 [21081,10,'-555.9,105.2/-555.6,109.4/2','42ak',north],
 [21081,12,'-555.1,122.3/-554.9,126.4/2','42aw',south],
 [21081,9,'-561.1,105.5/-555.9,105.2/2','42aj',returning],
 [21081,13,'-554.9,126.4/-560.2,126.5/2','42aw',returning],
 [21081,14,'-560.2,126.5/-562.5,126.5/2','42cu',square],
 [21081,15,'-562.5,126.5/-562.6,121.4/2','42cu',returning],
 [21081,16,'-562.6,121.4/-566.7,121.6/2','42cu',terrace],
 [21081,17,'-566.7,121.6/-571.7,121.7/2','42cu',stream],
 [21081,18,'-571.7,121.7/-571.5,125.9/2','42cs',{...blank(brick),partyTop:3.341}],
 [21082,0,'-566.7,121.6/-566.5,125.7/1','42cu',house([4,2,-571.5,125.9],brick,[1,3.368],pin,{finish:'ladrillo'})],
 [21082,1,'-566.5,125.7/-571.5,125.9/1','42cu',{...face,solar:[[.512,1.425,4,1,1.036,1.658]]}],
 [21082,2,'-571.5,125.9/-571.7,121.7/1','42cu',{continuation:true}],
 [21082,3,'-571.7,121.7/-566.7,121.6/1','42cu',{continuation:true}],
 [21083,1,'-546.6,133.3/-546.4,127.2/1','42am',house([4,3,-539.5,127.5],chalk,[1,2.964],[-546.4,127.2],{hip:[6.878,.467,.218,0,0,undefined,3.006,'#c78158']})],
 [21084,1,'-552.4,109.4/-551.9,122.3/1','42al',house([4,3,-555.1,122.3],chalk,[1,6.756],pin,classical)],
 [21085,5,'-566,105.8/-561.1,105.5/1','42aj',house([6,2,-565.6,108.5],brick,[1,3.331],pin,round)]
]
