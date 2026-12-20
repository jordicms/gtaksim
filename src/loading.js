// Runs before the world data arrives. Only a genuinely slow start requests a photo.
const byId=id=>document.getElementById(id)
const root=byId('load'),poster=byId('brisaCover'),status=root.querySelector('[role=status]')
const gallery=byId('loadCard'),photo=byId('loadPhoto'),hold=byId('holdSlides')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let slides=BRISA_SLIDES
let timer,index=0,busy=false,paused=false,closed=false

const preview=byId('loadLight'),frame=byId('posterFrame')
const previewUrl=()=>preview.currentSrc||preview.src
const paintPreview=()=>{frame.style.backgroundImage='url("'+previewUrl()+'")'}
preview.onload=paintPreview
paintPreview()
const fallback=()=>{
 frame.querySelector('source').srcset=preview.parentElement.querySelector('source').srcset
 poster.src=preview.src
}
if(poster.complete&&!poster.naturalWidth)fallback()
else poster.addEventListener('error',fallback,{once:true})

function schedule(){
 clearTimeout(timer)
 if(!closed&&!paused&&!document.hidden&&!busy&&slides.length&&(!motion.matches||gallery.hidden))
   timer=setTimeout(advance,6000)
}
async function advance(){
 if(closed||paused||document.hidden)return
 busy=true
 const [src,place,district]=slides[index]
 const next=new Image()
 next.alt=place+' en el juego'
 next.decoding='async'
 next.fetchPriority='low'
 next.src=src
 try{
   await next.decode()
   if(closed||paused||document.hidden)return
   byId('loadDistrict').textContent=district
   byId('loadPlace').textContent=place
   photo.replaceChildren(next)
   hold.hidden=motion.matches
   root.classList.add('showing')
   gallery.hidden=false
   index=(index+1)%slides.length
 }catch{
   // A missing optional photo must never keep the player out of the game.
   if(!closed){slides.splice(index,1);if(index>=slides.length)index=0}
 }finally{
   busy=false
   schedule()
 }
}
hold.onclick=()=>{
 paused=!paused
 hold.setAttribute('aria-label',paused?'Reanudar fotografías':'Pausar fotografías')
 hold.querySelector('path').setAttribute('d',paused?'M7 5L18 12L7 19Z':'M8 5v14m8-14v14')
 schedule()
}
function changed(){hold.hidden=motion.matches;schedule()}
motion.addEventListener('change',changed)
document.addEventListener('visibilitychange',schedule)
schedule()

function stop(){
 closed=true
 clearTimeout(timer)
 document.removeEventListener('visibilitychange',schedule)
 motion.removeEventListener('change',changed)
 slides=[]
}
export function step(message){
 if(!closed)status.textContent=message
}
export function done(){
 stop()
 root.hidden=true
 poster.removeAttribute('src')
 frame.querySelector('source').removeAttribute('srcset')
 photo.replaceChildren()
 root.replaceChildren()
 document.getElementById('gameUI').inert=false
}
export function fail(message){
 if(closed)return
 stop()
 status.textContent=message
 root.classList.remove('showing')
 root.classList.add('failed')
 gallery.hidden=true
 const retry=byId('loadAgain')
 retry.hidden=false
 retry.onclick=()=>location.reload()
}
