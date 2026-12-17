// Use the same normalisation in stable links and in the search field.
export const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()

// Keep public links stable while accepting common spellings of street names.
const queryText=s=>fold(s).replace(/\bbaier\b/g,'bayer').replace(/\bcastellon\b/g,'castello')
 .replace(/\bsanto tomas\b/g,'sant tomas').replace(/\bbenicasim\b/g,'benicassim')
 .replace(/\bjaime i\b/g,'jaume i').replace(/\bsecretario\b/g,'secretari')

// Aliases preserve bookmarks after merging duplicate directory listings.
export const renamed=new Map([
 ['local-la-santa','local-buddha-benicassim'],
 ['local-picadilly-coffee','local-cafeteria-piscina'],
 ['local-ctrl-innova','local-latelier-de-clara'],
 ['local-peluqueria-cris','local-acm-nails'],
 ['local-sun-magic','local-san-miguel-e-hijos'],
 ['local-bec','local-kilkenny-centro-de-ingles'],
 ['local-dos-mossets','local-emily-boutique'],
 ['local-autoescola-emes','local-hello-nails'],
 ['local-pescaderia-sergio','local-itinerantur-estatut'],
 ['local-autoescuela-benicassim','local-la-carta-daurada'],
 ['local-cafetto','local-el-gauchito'],
 ['local-loto-moda','local-a-mitges'],
 ['local-pepes-pollos','local-degusto'],
 ['local-druni','local-druni-sant-tomas'],
 ['local-sara','local-portal-castello-62'],
 ['local-sedano','local-sedano-interiorismo'],
 ['local-bufambo','local-ay-carino'],
 ['local-fuit','local-fuit-lounge'],
 ['local-acapulpo','local-acapulco'],
 ['local-aloha-deco-beach','local-aedas-homes'],
 ['local-paquita-baier-59','local-el-patio-de-la-masia'],
 ['local-pass4word','local-adrian-fernandez'],
 ['local-alfredo-marques','local-madre-superiora'],
 ['local-cafeteria-churreria','local-pizzeria-pinarlandia'],
 ['local-tasca-instinto','local-tobiko'],
 ['local-benicassim-home','local-portal-castello-62'],
 ['local-natural-petshop','local-flora-i-fauna'],
 ['local-la-dolcoreta','local-amori-e-sapori'],
 ['local-la-montgarri','local-la-piccolina']
])

export function tripSearch(trips){
 // A retired URL can still be the name visitors remember. An exact
 // former name ranks ahead of partial matches in other businesses.
 const former=new Map([...renamed].map(([key,id])=>[queryText(key.replace(/^local-/,'')),id]))
 const terms=new Map(trips.map(t=>[t.id,{
   name:queryText(t.name),detail:t.street?'':queryText(t.detail+' '+(t.alias||'')),
   alias:queryText(t.alias||'')
 }]))
 return function matchingTrips(ids,query){
  const term=queryText(query)
  if(!term)return ids
  const words=term.split(' '),previous=former.get(term),results=[[],[],[],[],[],[],[]]
  // Enter follows the displayed order. A full name takes precedence over
  // a partial match such as «Mar» inside «Marinus». Prefer a matching
  // shop to a viewpoint with the same words, also for name + number.
  for(const id of ids){
    const {name,detail,alias}=terms.get(id)
    const local=id.startsWith('local-')
    if(name===term)results[0].push(id)
    // A former spelling may separate words that are now printed together.
    else if(id===previous||local&&words.length>1&&name===words.join(''))results[1].push(id)
    else if(words.every(w=>(' '+name+' ').includes(' '+w+' ')))results[local?2:3].push(id)
    else if(words.every(w=>name.includes(w)))results[4].push(id)
    else if(words.every(w=>name.includes(w)||detail.includes(w))){
      const named=local&&words.some(w=>w.length>2&&!/^\d+$/.test(w)&&(' '+name+' ').includes(' '+w+' '))
      // A full trading name in the aliases (e.g. Mercat de Vell)
      // comes before a caption that only mentions the shop.
      const phrase=local&&words.length>1&&(' '+alias+' ').includes(' '+term+' ')
      results[named||phrase?5:6].push(id)
    }
  }
  return results.flat()
 }
}
