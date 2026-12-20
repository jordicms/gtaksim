// The last metre is always the storefront's own approach. For the
// agents by the sea use the actual opening at no. 71, then the aisle
// between the covered spaces and the blocks. The café opens onto the
// other street. Its route follows the same pavement as El Sol.
const through71=[[-173.19,-107.35],[-170.98,-104.82],[-165.12,-104.2],[-107.45,-99.29],[-45.67,-94.89],[-39.47,-93.57]]
// The corner of Bon Repòs and the four homes at no. 3 used to be
// transparent to the path finder. Use the promenade all the way to
// the shop. Turn around the restaurant's terrace on the seaward side.
const promenade=[[-180.2,-53.4],[-170.14,-59.8]]
const sea=[...promenade,[-39.3,-50.11]]
export const torreWalks={
 audire:through71,
 'b-v':[...through71,[-39.7,-80.97]],
 'heladeria-lolin':promenade,
 'la-garnatxa-del-mar':promenade,
 'el-sol-torre-sant-vicent':promenade,
 'angelo-torre-sant-vicent':[...promenade,[-64.76,-50.65]],
 'giulianis-beach':sea,
 torreon:[...sea,[-26,-49.85],[-20.89,-41.14]]
}
