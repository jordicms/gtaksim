import {juan,guarner,avenida} from './trazas.js'
import {alto} from './calle.js'

export function elementos({run,sign,row,place}){
 const j=run(juan),g=run(guarner),a=run(avenida),v=run(586081310)
 // Señales de sentido vistas desde los ramales, V2, V4 y V16.
 sign(run(24031273),-448.15,-1.89,'noLeft')
 sign(run(24031275),-450.15,1.66,'noRight')
 sign(v,-1489.01,2.16,'end')
 sign(g,alto-1.09,3.88,'stop')
 sign(g,-215.06,3.37,'cross')
 sign(g,-293.65,-3.39,'cross',true)
 sign(g,-451.65,-3.46,'cycleWarn',true)
 row(run(71810130),1,.12,'lamp',[-528.8,-504.1,-486.52])
 row(run(24031273),1,.12,'lamp',[-464.65])
 row(run(24031274),1,.128,'lantern',[-420.12])
 row(run(24031275),1,.21,'lamp',[-467.4,-431.77,-406.7])
 row(run(24031275),-1,.28,'lamp',[-387.4,-354.5,-331.44])
 row(j,-1,.49,'lamp',[-402.2,-433.62,-461.12])
 row(g,-1,.21,'lamp',[-435.36,-404.64,-373.6,-341.19,-310.76,-275.6,-250.47,-219.52])
 // V15–18. Islas de loseta y bolardos de piedra antes y después
 // de la calle sin salida. Los claros corresponden a pasos y vados.
 row(g,-1,.53,'bollard',[-316.51,-314.3,-312.13,-309.75,-306.86,-304.7,-302.45,-300.22],'stone')
 row(g,1,.48,'bollard',[-317.21,-314.8,-312.4,-302.57,-300.43,-293.76,-291.5],'stone')
 row(g,1,.48,'bollard',[-209.2,-207.4,-205.67],'stone')
 place(g,-218.36,3.98,'recycle')
 for(const [x,c] of [[-220.07,'yellow'],[-221.72,'blue']])place(g,x,4,'container',c)
 // Barcelona. Alcorques a ambos lados, dejando hueco en la
 // embocadura de Guarner y en los accesos del frente de las Villas.
 row(a,-1,.61,'lamp',[-1451.16,-1486.7,-1519.17,-1553.5,-1588.25,-1618.18])
 row(a,1,.62,'lamp',[-1461.44,-1493.8,-1528.9,-1561.34,-1594.13])
 for(const [k,arboles] of [
   [-1,[-1444.21,-1457.93,-1466.12,-1493.4,-1503.66,-1512.91,-1525.09,
     -1536.45,-1547.26,-1560.44,-1570.59,-1582.1,-1594.47,-1606.81]],
   [1,[-1445.65,-1454.62,-1469.5,-1481.33,-1490.4,-1502.28,-1513.9,-1522.12,
     -1535.37,-1547.18,-1556.24,-1568.44,-1580.01,-1588.87,-1602.56,-1615.24]]]){
   row(a,k,.517,'tree',arboles,'plane')
 }
 row(a,-1,.46,'bollard',[-1472.03,-1470.44,-1468.75,-1481.91,-1483.72,-1485.42,
   -1527.13,-1534.11,-1573.24,-1578.77],'stone')
 row(a,1,.49,'bollard',[-1474.52,-1479.4,-1516.19,-1520.32,-1579.16,-1584.4,-1606.18,-1612.26],'stone')
}
