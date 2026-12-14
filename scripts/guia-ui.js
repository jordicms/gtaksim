import {tripSearch} from '../src/tripSearch.js'

const el=id=>document.getElementById(id)
const {cars,groups,stops,missions,albums}=JSON.parse(el('library').textContent)
const match=tripSearch(stops),places=new Map(stops.map(t=>[t.id,t]))
const pad=x=>String(x).padStart(2,'0')
function node(parent,tag,value,style){
 const n=document.createElement(tag)
 if(style)n.className=style
 if(value)n.textContent=value
 parent.appendChild(n)
 return n
}
const drive=(link,key)=>{
 const params=new URLSearchParams(link.dataset.query)
 if(!params.has('prueba')&&!params.has('medir'))params.set('coche',key)
 link.href='Brisa.html?'+params
}
function launch(parent,text,query,style){
 const link=node(parent,'a',text,style)
 link.dataset.query=query
 drive(link,car.id)
 return link
}
let car=cars[0]
function select(current){
 car=current
 for(const btn of el('cars').querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn.dataset.id===car.id))
 el('hero').src=car.photo
 el('hero').alt=car.name+' en las calles de Benicàssim'
 el('model').textContent=car.name
 el('stats').textContent=car.kind+' · '+car.km+' km/h'
 el('note').textContent=car.note
 for(const link of document.querySelectorAll('a[data-query]'))drive(link,car.id)
}
for(const [i,t] of cars.entries()){
 const b=node(el('cars'),'button')
 node(b,'b',pad(i+1))
 b.append(t.name)
 b.dataset.id=t.id
 b.onclick=()=>select(t)
}
for(const [i,j] of missions.entries()){
 const row=node(el('missions'),'article','','row')
 node(row,'div',pad(i+1),'index')
 const block=node(row,'div'),head=node(block,'h3','','line')
 const query='mision='+j.id
 launch(head,j.title,query)
 node(head,'span',j.cash+' €','price')
 node(block,'p',j.intro)
 if(j.gold)launch(block,'Oro · '+Math.floor(j.gold/60)+':'+pad(j.gold%60),query+'&reto=oro','gold').setAttribute('aria-label',j.title+' · Reto de oro')
}
for(const [group,ids] of Object.entries(groups))node(el('group'),'option',group+' · '+ids.length).value=group
const results=el('stops'),input=el('search')
function refresh(){
 const list=match(groups[el('group').value]||groups.Todos,input.value)
 el('count').textContent=list.length+(list.length===1?' destino':' destinos')
 el('zero').hidden=!!list.length
 const box=document.createDocumentFragment()
 for(const id of list){
   const t=places.get(id),item=launch(box,'','vista='+id)
   node(item,'b',t.name,'go')
   node(item,'small',t.detail)
 }
 results.replaceChildren(box)
 results.scrollTop=0
}
el('group').onchange=refresh
input.oninput=refresh
input.onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing)results.firstElementChild?.click()
 if(e.key==='Escape'){input.value='';refresh()}
}
for(const {file,title} of albums){
 const a=node(el('albums'),'a',title)
 a.href=file
 node(a,'span',file.endsWith('.html')?'Galería ↗':'Lámina ↗')
}
el('albumSection').hidden=albums.length===0
select(car)
refresh()
