// Colour the actual terrain. Follows the common triangulation and curbs,
// without introducing a second ground plane. All paths are inside a lot.
// Each strip is a polygon in local (distance along, distance back).
export function lotColours(ctx,rows){
 for(const row of rows)for(const [tint,...path] of row.beds||[]){
   ctx.beginPath()
   ctx.fillStyle=tint
   for(const [u,z] of path)ctx.lineTo(...row.point(u,z))
   ctx.closePath()
   ctx.fill()
 }
}
