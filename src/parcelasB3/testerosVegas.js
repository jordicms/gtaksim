import {blank,outline,pane,canopy,grille} from './casas.js'

// The two houses which look onto Las Vegas meet at right angles. The
// third ridge follows the long axis of 120, parallel to the back garden.
// 122 and 124 across the hedge retain their A5 gables and lower wings.
const sand='#ebd1a5',white='#fffcf5',wood='#75452e',light='#c5ab8e',tile='#d9a377'
const rock='#d7bd99',dark='#584334',slate='#a4aea8',blue='#697f9f'
const cap=(t,d,h=2)=>[t,d,h,.499,white,'rejillas']
const a=[-415.4,-236.2],b=[-433.8,-237.4],c=[-435.2,-210.6]
const low=w=>outline(w,white,a,[1,3.051])
const panel=blank(white),wall=blank(sand)
const slit=t=>pane(t,.694,'media',.847,2.231,slate,white)
const shutter=(t,w=1.171)=>pane(t,w,'mallorquina',.822,2.342,wood)
const capTile=(t,w,y=2.893)=>[t,w,y,.558,.287,white,false]
const grate=(t,w)=>pane(t,w,'mate',.892,2.271,slate,'barras')
export const testerosVegas=[
 [116,0,'-415.7,-230.9/-418.2,-231/1','33df',low([8,4,-405.1,-230.8,7,-415.4,-236.2])],
 [116,1,'-418.2,-231/-417.8,-238.3/1','33de',{...panel,hoods:[capTile(.5,7.393)]}],
 [116,2,'-417.8,-238.3/-404.8,-237.7/1','33df',{...panel,ground:[grate(.209,1.128),pane(.469,1.101,'carbon',.129,2.278,dark),grate(.783,1.19)],
   hoods:[capTile(.5,13.269)],ledges:[canopy(.5,13.083,.289,2.702,light)]}],
 [116,3,'-404.8,-237.7/-405.1,-230.8/1','33df',{...panel,ground:[grille(.27,1.265)],hoods:[capTile(.5,7.093)]}],
 [117,0,'-407,-221.9/-407.3,-216.6/2','33df',outline([10,5,-415.4,-236.2,9,-406.8,-226.3],white,a,[2,6.237])],
 [117,4,'-415.7,-230.9/-415.4,-236.2/2','33de',{...panel,upper:[pane(.558,1.026,'vidrio',.858,2.276,'#b3c5ca')]}],
 [117,5,'-415.4,-236.2/-406.9,-235.8/2','33df',{...panel,upper:[slit(.425),slit(.583)],
   ledges:[canopy(.504,2.564,.198,5.464,white)],hoods:[capTile(.503,8.551,3.044)]}],
 [117,6,'-406.9,-235.8/-407.1,-230.9/2','33df',{...panel,ridge:[8.571,1.262,4.282,.262,tile,null,14.258,0],
   upper:[pane(.742,1.326,'media',.773,2.146,slate)]}],
 [119,0,'-407,-221.9/-405,-221.8/1','33df',low([8,4,-418.6,-222.4,7,-407.3,-216.6])],
 [118,0,'-424.9,-228/-434.2,-228.5/2','33dd',outline([4,2,-433.8,-237.4,3,-424.4,-236.9],sand,b,[2,6.265])],
 [118,1,'-434.2,-228.5/-433.8,-237.4/2','33ak',{...wall,upper:[.258,.418,.578].map(slit),ground:[slit(.736)],
   ashlar:[[.124,.711,.256,5.636,.094,.001,rock]],patches:[[.5,8.825,.135,.977,rock,'mamposteria']],
   ledges:[canopy(.433,4.152,.174,5.424,white)]}],
 [118,2,'-433.8,-237.4/-424.4,-236.9/2','33dd',{...wall,ridge:[8.924,1.333,4.464,.256,tile],flues:[cap(.732,3.983,2.047)],
   upper:[shutter(.25),pane(.655,2.025,'vidrio',.796,2.51,'#a2afb0')],
   ground:[grate(.181,1.274),pane(.457,1.327,'nogal',.144,2.379,wood),grille(.752,1.772)],
   patches:[[.5,9.424,2.876,.479,white]],ledges:[canopy(.5,9.527,2.693,2.837,wood)]}],
 [118,3,'-424.4,-236.9/-424.9,-228/2','33de',{...wall,upper:[shutter(.517)]}],
 [120,0,'-416.1,-209.6/-416.5,-200.7/2','33ai',outline([4,2,-435.7,-201.7,3,-435.2,-210.6],white,c,[2,6.2])],
 [120,1,'-416.5,-200.7/-435.7,-201.7/2','33aj',{...panel,upper:[shutter(.742),shutter(.879)],
   hoods:[capTile(.82,6.687)],flues:[cap(.849,4.316,1.953)]}],
 [120,2,'-435.7,-201.7/-435.2,-210.6/2','33dq',{...panel,ground:[grate(.516,1.181)],
   upper:[pane(.199,.663,'vidrio',1.148,2.087,blue)],patches:[[.5,8.939,.098,.84,rock,'mamposteria']]}],
 [120,3,'-435.2,-210.6/-416.1,-209.6/2','33du',{...panel,ridge:[8.921,1.317,4.455,.286,tile],
   upper:[shutter(.253)],hoods:[capTile(.316,11.601)]}]
]
