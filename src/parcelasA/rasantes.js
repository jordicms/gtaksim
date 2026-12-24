// Ajuste de un volumen con alzado medido a su calle. Vive aparte de las tablas
// de alzados.js para que el trabajador, que recibe la receta hecha, no las cargue.
// A level lintel does not imply a level street. Sample each threshold in
// the same terrain as the pedestrian. Store numbers only for the worker.
export function fitGround(block,height){
 // The first row of a suspended bay is a window above an arcade.
 if(block.overhang)return
 // En la ladera (parcelasH/apoyo.js) los muros bajan hasta el punto más hondo.
 if(Object.values(block.elevations).some(e=>e?.cimiento))block.foot=Math.min(block.foot??block.base-3,...block.p.map(q=>height(...q)-.6))
 // A suspended BU may have neither posts nor a commercial frontage.
 // Its first apertures sit one storey above the adjoining footway.
 const first=block.elevations[0]
 if((first?.domestic||first?.envelope?.domestic)&&!Object.values(block.fronts||{}).some(f=>f.stores?.length))delete block.fronts
 // A shop may have been fitted to the OUTER face of a cadastral
 // oriel. Keep its catalogue entry and panel index. Only the rendered
 // sheet and its sill follow the surveyed ground line, as do collisions.
 if(first?.retailBase){
   const {edge,id,ring}=first.retailBase,f=block.fronts?.[edge]
   if(f?.stores?.length===1&&f.stores[0].id===id){
     block.p=ring
     const [x,z]=ring[edge],[u,v]=ring[(edge+1)%ring.length]
     const ground=height((x+u)/2,(z+v)/2)-.08
     f.bottom=ground
     f.stores=[{...f.stores[0],left:0,right:Math.hypot(u-x,v-z),ground}]
     f.lintel=block.base+block.h
   }
 }
 const flight=first?.cantilever
 if(flight&&!block.fronts){
   // A separate slender BU may already be represented by the adjoining
   // building's raised slabs. Keep only the bearing at street level.
   if(block.elevations[0].enclosed)block.shelter=true
   block.base+=flight[0]
   block.foot=block.base
   block.overhang=true
   return
 }
 // BU can survey the outer edge of stacked balconies as a separate
 // ring around occupied rooms. Recess the supporting walls, then bring
 // the terraces out to that outline. Keep the original survey immutable.
 const wrap=block.elevations[0]?.envelope
 // A measured outline can replace the inferred domestic openings on
 // fragmented edges. Never reindex an edge supporting a shop.
 if(wrap&&!block.fronts){
   if(wrap.flat)delete block.roofRecord
   block.p=wrap.ring
   if(!wrap.keepCourts)block.holes=[]
   block.elevations=wrap.faces
 }
 const faces={}
 for(const [i,spec] of Object.entries(block.elevations)){
   const a=block.p[i],b=block.p[(Number(i)+1)%block.p.length]
   if(spec.shelter||spec.joint||spec.stack||spec.enclosed)block.shelter=true
   if(spec.roofTone)block.roofTone=spec.roofTone
  // Cubierta plana sin color en la ortofoto: la finca dice el suyo.
  if(spec.losa)block.losa=spec.losa
   // A surveyed roof keeps the photographed cover but not the inferred
   // pitch: neither the family profile nor the four-sided hip bit.
   if(spec.ownRoof){delete block.profile;if(block.roofRecord)block.roofRecord&=~134217728}
   // Where a prior balcony survey exists keep its exact setbacks and
   // footprint. Only the verified panel is replaced by the summer view.
   if(spec.windowWall){
     block.windowWall=spec.windowWall
     block.balcony??=spec.windowWall.front
   }
   if(spec.magna)block.entrances=spec.magna.ground.slice(0,2).map(p=>[0,2].map(j=>
     height(...p[j].map((x,k)=>(x+p[j+1][k])/2))))
   const side=block.fronts?.[i]?.side??-1
   // A narrow return of an existing shop can share the section with
   // another door. Keep the catalogue and its entrance on the main face.
   // Some residential panels used to be attached as scenery to a
   // nearby shop. Only retire that named wing, never the main premises.
   if(spec.residence){
     const f=block.fronts?.[i]
     if(f?.stores?.length&&f.stores.every(s=>s.corner&&s.panel===spec.residence)){
       const {stores,gallery,...front}=f
       block.fronts[i]=front
     }
   }
   if(spec.wingWidth&&block.fronts?.[i]?.stores){
     const f=block.fronts[i]
     f.stores=f.stores.map(s=>s.corner?{...s,right:s.left+spec.wingWidth}:s)
   }
   const floors=spec.ground?.map(([t])=>{
     const u=side<0?1-t:t
     return height(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u)-.08
   })
   faces[i]=spec.cornerPorch?.stair?{...spec,datum:height(...a),floors}:floors?.length?{...spec,floors}:spec
 }
 if(block.windowWall)delete faces[block.balcony.index]
 block.elevations=faces
}

// The terrace on Sant Tomàs is open to the sky on the street side.
// Keep the fifth level and the highest point, but set the room behind
// the railing. The small inset outline is a visual estimate, not a BU.
export function setBack(block){
 const deck=Object.values(block.elevations).find(t=>t.deck)?.deck
 if(!deck)return
 const h=block.h/block.levels
 block.loft={base:block.base+block.h-h,h,p:deck,levels:1,civic:'#f6f5f0',overhang:true}
 block.levels--
 block.h-=h
 for(const f of Object.values(block.fronts||{})){
   f.levels=block.levels
   f.lintel=block.base+block.h
 }
}
