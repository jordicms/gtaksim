import {endpoint,interruption,transport} from './mobileAlerts.js'

const key='brisa-avisos-102023a',tabKey=key+'-tab'
function install(panel,s,last,saveSession){
 const box=document.createElement('details')
 box.innerHTML='<summary>Avisos de fallos · 102023a</summary><p>Al activar los avisos se enviarán a Sentry el navegador, sistema, métricas, posición en el juego y tipos de eventos recientes. El servicio recibe tu IP al conectar. Puedes desactivarlos aquí.</p><label>DSN público de Brisa <input type="url" autocomplete="off" spellcheck="false" style="display:block;width:100%;font-size:16px;min-height:44px;user-select:text"></label><button>Activar avisos</button> <button>Enviar prueba</button> <button>Desactivar</button><p role="status"></p>'
 panel.querySelector('pre').before(box)
 const [enable,test,disable]=box.querySelectorAll('button'),input=box.querySelector('input'),status=box.querySelector('[role=status]')
 const synthetic=new URLSearchParams(location.search).has('ensayo')
 s.synthetic=synthetic
 if(synthetic){
   box.innerHTML='<summary>Avisos desactivados durante el ensayo automático</summary>'
   return
 }
 let tab,dsn,client,store
 try{store=localStorage;dsn=store.getItem(key)}catch{}
 try{tab=sessionStorage.getItem(tabKey);sessionStorage.setItem(tabKey,String(s.start))}catch{}
 input.value=dsn||document.body.dataset.sentry||''
 function show(message){
   const active=s.enabled=!!client
   input.disabled=enable.disabled=active
   test.disabled=disable.disabled=!active
   status.textContent=message
   box.querySelector('summary').textContent='Avisos de fallos · '+(active?'activos':'desactivados')+' · 102023a'
 }
 function connect(){
   client=transport(store,dsn)
   show('Avisos activos en este navegador.')
 }
 enable.onclick=()=>{
   dsn=input.value.trim()
   if(!endpoint(dsn))return show('Revisa el DSN público de Sentry Cloud.')
   try{store.setItem(key,dsn)}catch{return show('Para activar los avisos se necesita almacenamiento local.')}
   connect()
   persist()
 }
 disable.onclick=()=>{
   try{store.removeItem(key)}catch{return show('No se pudo guardar el cambio.')}
   client?.stop();client=null;show('Envíos desactivados y cola eliminada.');persist()
 }
 test.onclick=async()=>{
   const current=client
   test.disabled=true
   try{
     const result=await current.send('test',s)
     if(client!==current)return
     show(({ok:'Sentry aceptó la prueba. Comprueba el aviso en tu correo o Slack.',
       failed:'Sentry rechazó la petición. Revisa el DSN.',limited:'Espera diez segundos antes de repetir.'})[result]||'Pendiente de envío. Revisa la conexión y vuelve a abrir la prueba.')
   }catch{show('No se pudo enviar la prueba.')}
 }
 if(endpoint(dsn)){
   connect()
   const kind=interruption(last,{tab,now:s.start,nav:s.nav,discarded:document.wasDiscarded})
   if(kind)client.send(kind,last,{nav:s.nav})
   void client.flush()
 }else show('Solo diagnóstico local.')
 window.addEventListener('online',()=>client?.flush())
 window.addEventListener('storage',e=>{
   if((e.key===key||e.key===null)&&e.newValue!==dsn){
     client?.stop();client=null;show('Avisos desactivados por cambio en otra pestaña.')
   }
 })
 window.brisaAlerts.sector=(id,error)=>{
   try{client?.send('sector',s,{id,error})}catch{}
 }
 return {event(type,detail){
   if(type==='pagehide'||type==='test-navigation'||type==='freeze')s.leaving=true
   if(type==='pageshow'||type==='resume')s.leaving=false
   if(type==='visibilitychange'||type==='pageshow')s.suspended=document.hidden
   if(type==='error'||type==='unhandledrejection'||type==='contextlost'||type==='startup-error'){
     try{client?.send(type,s,detail)}catch{}
   }
 }}
 function persist(){s.saved=Date.now();saveSession(true)}
}
window.brisaAlerts=function(panel,s,last,save){
 try{return install(panel,s,last,save)}catch{return undefined}
}
