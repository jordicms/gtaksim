import {avenida,hotel,playa,pedrera,termal,bolsa,puente,bifurca,enlace,costa} from './trazas.js'
import {alto} from './calle.js'

export function elementos({run,sign,row,place,add,light}){
 const a=run(avenida),u=run(hotel),p=run(playa),b=run(bifurca),v=run(termal),g=run(pedrera)
 // V8–15. Dos refugios, con un paso a cada lado. La entrada hacia
 // Oropesa y su tramo complementario se dibujan en sentido contrario.
 light(a,-1736.46,1,'avenue',[2.39],3.87)
 light(run(839714417),-1741.64,-1,'avenue',[2.39],3.86)
 light(u,-1731.08,1,'avenue',[],2.28)
 light(b,-1774.94,1,'avenue',[],3.49)
 light(b,-1769.27,-1,'avenue',[],3.39)
 light(run(enlace),10.85,1,'avenue',[],2.2)
 sign(a,-1643.84,3.98,'cross')
 sign(u,alto,2.4,'stop')
 sign(run(24030997),-21.87,-2.36,'closed',true)
 sign(p,-1671.61,3.57,'access')
 add('sign',[41.44,-1838.83],-.76,'closed')
 sign(v,24.38,-3.04,'parking',true)
 sign(v,54.3,-2.97,'noParking',true)
 sign(a,-1733.1,-3.96,'limit30',true)
 sign(run(costa[0]),6.7,-4.21,'limit50',true)
 sign(run(costa[0]),10.43,-4.15,'noPassing',true)
 sign(run(71810141),2.71,2.56,'triangle')
 sign(run(71810132),9.66,3.65,'cycleWarn')
 sign(run(puente),-1785.5,-3.17,'cycleWarn',true)
 sign(run(costa[1]),42.82,3.91,'parking')
 add('panel',[7.56,-1765.87],1.145,'centre')
 add('panel',[26.64,-1796.02],1.25,'centre')
 add('stone',[2.33,-1810.37],2.2)
 add('stone',[4.33,-1809.08],2.2)
 add('sign',[-7.38,-1805.18],-1.11,'bus')
 add('bench',[-11.36,-1807.29],-1.127,-1)
 add('recycle',[-105.24,-1871.46])
 place(v,36.94,3.57,'container')
 add('container',[-93.6,-1856.5],-.86)
 // V1–3. Alcorques y faroles entre la última villa y el chaflán.
 row(a,-1,.49,'tree',[-1628.64,-1638.61,-1651.34,-1660.2,-1673.41,-1682.89,-1693.9,-1706.1,-1715.2,-1725.19],'plane')
 row(a,1,.52,'tree',[-1624.82,-1636.49,-1653.73,-1664.18,-1676.38,-1683.74,-1693.02,-1703.82,-1710.76],'plane')
 row(a,-1,.53,'lantern',[-1642.67,-1671.29,-1703.8,-1728.31])
 row(a,1,.55,'lantern',[-1629.45,-1659.69,-1689.8,-1723.01])
 row(a,-1,.46,'bollard',[-1630.5,-1636.8,-1663.27,-1669.68,-1694.61,-1701.51],'stone')
 row(a,1,.46,'bollard',[-1685.22,-1690.91,-1712.51,-1720.11],'stone')
 row(run(839714417),1,.43,'bollard',[-1742.12,-1743.93,-1745.58])
 row(u,-1,.28,'lantern',[-1716.58,-1729.56])
 row(p,-1,.16,'lantern',[-1694.55,-1673.81])
 row(p,1,.49,'lantern',[-1699.57,-1671.97])
 place(u,-1726.71,-4.96,'litter')
 place(u,-1713.22,-3.11,'container','blue')
 place(u,-1710.97,-3.11,'container','yellow')
 for(const [id,x] of [[costa[1],[31.87,64.68,95.64,127.51,154.84]],[costa[2],[178.69]]])
   row(run(id),1,.34,'lamp',x)
 row(v,-1,.28,'lamp',[29.3,59.49,94.61,125.26,159.83])
 row(g,1,.27,'lamp',[-12.18,-44.12,-72.43,-100.71,-133.32])
 // Manchas de copa a los pies del antiguo terraplén. Solo la
 // parte pública, dejando el camino de tierra y la senda despejados.
 for(const [x,z,h] of [[-13.6,-1763,7.53],[-9,-1765.69,6.61],[-11.3,-1759.84,6.85],
   [24.59,-1788.04,7.27],[33.76,-1788.81,6.52],[48.52,-1787.91,8.36],
   [42.62,-1784.41,7.67],[57.21,-1791.59,6.19],[48.46,-1819.52,6.53]])add('pine',[x,z],x*.5,h)
 add('tree',[4.51,-1811.81],.71,'plane')
 for(const p of [[-1.95,-1788.9],[.16,-1789.51],[2.12,-1790.2],[3.75,-1791.93]])add('peg',p)
}
