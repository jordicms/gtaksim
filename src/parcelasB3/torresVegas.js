import {outline} from './casas.js'

// The two taller 11-level outlines INCLUDE the open space below.
// There are eight rows of dwellings and an open ground level. Match
// the two stair enclosures to the deck and leave a small roof head.
const europa=[-387.1,-300.9],vegas=[-389.2,-257.9]
const pair=(whole,align,phase,glass)=>({whole,align,domestic:true,ground:[],plain:true,enclosed:true,storeys:[9,27.327],twin:{phase,glass}})
const cover=(whole,n,points)=>({whole,domestic:true,ground:[],plain:true,shelter:{points,n,top:2.483,tilt:.29,metal:'#e2ded1',colour:'#e7e5df'}})
export const torresVegas=[
 // Which corner terraces have glazing, from the ground up. The full
 // grouping can be read from the public faces. Interior corners are
 // less certain than the corners of Europa and Las Vegas.
 [549,0,'-387.1,-300.9/-360.5,-299.6/11','33ce',pair([4,0,-387.1,-300.9,1,-360.5,-299.6,2,-361.2,-285.4,3,-387.8,-286.8],europa,0,[[1,2,3,5,7,8],[1,2,3,5,7,8],[1,3,5],[1,3,7]])],
 [548,0,'-375.2,-295.8/-370.2,-295.5/10','33cc',outline([6,3,-372.8,-291.4,5,-375.7,-287.9],'#b3aea2',europa,[10,29.266])],
 [547,0,'-388.4,-271.6/-361.9,-270.1/11','33cv',pair([4,0,-388.4,-271.6,1,-361.9,-270.1,2,-362.6,-256.4,3,-389.2,-257.9],vegas,1,[[1,4,7],[1,2,3,4,6],[2,3,4,7],[2,3,4,5,6,7]])],
 [550,0,'-376.8,-269.4/-374,-269.2/10','33cx',outline([6,3,-371.8,-265.5,5,-377.3,-261.5],'#b3aea2',vegas,[10,29.266])],
 [551,0,'-359.1,-309.4/-359.5,-304.1/1','33ci',cover([4,2,-387,-305.7,3,-386.9,-310.6],10,[0,1,2,3])],
 [552,0,'-352.3,-250.6/-358.3,-251.1/1','33cq',cover([5,2,-355.3,-305.7,4,-352.2,-251.6],18,[0,1,2,3])],
 [553,0,'-398.6,-258.4/-396.6,-285.2/1','33cx',cover([4,2,-391.9,-284.8,3,-393.7,-258.2],9,[1,2,3,0])],
 [546,0,'-399.5,-248.2/-398.6,-255.4/1','33cu',cover([4,2,-362.5,-252.2,3,-363.2,-245.3],12,[0,1,2,3])]
]
