// Use the same normalisation in stable links and in the search field.
export const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()

// Keep public links stable while accepting common spellings of street names.
const queryText=s=>fold(s).replace(/\bbaier\b/g,'bayer').replace(/\bcastellon\b/g,'castello')
 .replace(/\bsanto tomas\b/g,'sant tomas').replace(/\bbenicasim\b/g,'benicassim')
 .replace(/\bjaime i\b/g,'jaume i').replace(/\bsecretario\b/g,'secretari')

export function tripSearch(trips){
 const terms=new Map(trips.map(t=>[t.id,{name:queryText(t.name),detail:t.street?'':queryText(t.detail+' '+(t.alias||''))}]))
 return function matchingTrips(ids,query){
  const term=queryText(query)
  if(!term)return ids
  const words=term.split(' '),results=[[],[],[],[]]
  // Enter follows the displayed order. A full name takes precedence over
  // a partial match such as «Mar» inside «Marinus», then come descriptions.
  for(const id of ids){
    const {name,detail}=terms.get(id)
    if(name===term)results[0].push(id)
    else if(words.every(w=>(' '+name+' ').includes(' '+w+' ')))results[1].push(id)
    else if(words.every(w=>name.includes(w)))results[2].push(id)
    else if(words.every(w=>name.includes(w)||detail.includes(w)))results[3].push(id)
  }
  return results.flat()
 }
}
