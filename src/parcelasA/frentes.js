// PNOA and the street views agree on the front two roofs and, separately,
// on a small tiled outbuilding. Only the front section up to the
// visible roof break is represented. Never edit BU or infer an address.
// Keep these reversible when imagery or the survey is refreshed.
const candidates=[
 {plot:5595,source:'2cb',p:[[-1070.7,-61.3],[-1072.1,-53.9],[-1079.95,-54.977],[-1079.95,-62.66]],levels:2,h:6.23},
 {plot:5820,source:'2ci',p:[[-1043.4,-165.5],[-1046.6,-162.1],[-1056.3,-171.1],[-1053.3,-174.4]],levels:2,h:6.12},
 {plot:6189,source:'3cu',p:[[-764.49,-125.37],[-765.77,-132.35],[-760.68,-133.301],[-759.40,-126.31]],levels:1,h:2.735}
]
export function observedFronts(map){
 const raw=map.buildings
 if(raw?.length!==22760||raw[19952].p[3]?.join()!=='-1070.7,-61.3'||
    raw[20791].p[1]?.join()!=='-1046.6,-162.1')return []
 return candidates
}
