# Avisos de Brisa en el teléfono afectado

El motor de referencia es `102023a`. La prueba añade el envío voluntario de incidencias a Sentry Cloud. El diagnóstico local funciona incluso con los envíos desactivados.

## Antes de jugar

1. El proyecto **gtabenicassim** (Browser JavaScript, Vanilla y Error Monitoring) debe recibir los errores del entorno `prueba-movil`. Configura una alerta de incidencias con el equipo o correo que debe recibirla. Si usas Slack, selecciona el canal en Sentry. Incluye los eventos de nivel warning para cubrir las interrupciones y los sectores. Una regla limitada a incidencias nuevas solo avisa la primera vez por grupo.
2. En la subruta `prueba-102023a/`, toca el indicador de FPS, abre **Avisos de fallos** y comprueba el DSN público. Si está vacío, pega el de **Settings → Projects → gtabenicassim → Client Keys (DSN)**. Nunca pegues un token de cuenta.
3. Pulsa **Activar avisos** y **Enviar prueba**. Busca **Brisa · Prueba manual de avisos** en Sentry y confirma que llega el aviso al destinatario. Una respuesta HTTP satisfactoria solo confirma la aceptación de la petición. El navegador y la PWA pueden tener almacenamientos distintos.
4. Juega como cuando se produjo el fallo. Conserva el mismo dispositivo, perfil, navegador, orientación y recorrido para la comparación. Evita abrir varias pestañas de prueba. Si se corta, vuelve a la misma dirección en la misma pestaña. Abre el indicador y usa **Compartir** para guardar también el informe local con las dos sesiones. Los ensayos automáticos silencian los avisos.
5. Con **Desactivar** se borra la cola local y cesan los envíos futuros. Los avisos ya enviados se gestionan en el proyecto de Sentry.

## Qué se puede deducir

| Señal | Interpretación |
| --- | --- |
| Error global, promesa rechazada o fallo de arranque | Excepción observada. Puede ser recuperable. |
| WebGL perdido | Evento real del canvas. La restauración queda en el registro local. |
| Fallo de sector | Falló la carga sin cancelación. Puede haber generación local de respaldo. |
| Posible interrupción | Al arrancar aparece una sesión visible sin cierre, con guardado de hace como máximo dos minutos y coincidencia de pestaña o recarga sin identificador. Admite falsos positivos. |
| Descarte | El navegador indicó descarte al abrir de nuevo. La causa concreta queda pendiente. |

La terminación del proceso puede impedir todo envío en ese momento. Si se pierde el almacenamiento, no se reabre a tiempo o la sesión quedó en segundo plano, puede faltar el aviso. Una interrupción por sí sola no acredita falta de memoria. El informe local anterior mantiene más detalle. El registro guarda muestras cada 15 segundos en condiciones normales y también cambios de ciclo de vida.

El cuerpo enviado incluye el tipo, versión, familia de navegador y sistema, métricas disponibles, posición redondeada dentro del mapa, códigos de sector y tiempos y tipos de eventos recientes. Omite textos de excepciones, direcciones de página, identificadores de usuario y capturas. Sentry recibe la IP de red y cabeceras habituales del navegador. La estimación WebGL no mide toda la memoria del proceso. Hay un límite de un aviso de cada tipo por cinco minutos y una cola de cuatro durante un máximo de 24 horas. Se reintenta al abrir de nuevo, al recuperar conexión o al producirse otra incidencia, respetando la espera tras fallos transitorios.

## Construcción y publicación

Ejecuta `npm ci`, `npm run check` y `node scripts/prueba-avisos.mjs`. La salida local está en `dist/avisos/prueba-102023a/`. El script admite la variable pública `BRISA_SENTRY_DSN`. Nunca requiere una clave privada. Pruebas específicas con `node --test test/mobile-*.test.mjs`.

La publicación normal de main no incluye el envío de avisos ni la subruta. El flujo que las publicaba juntas está en la rama `motor/avisos-102023a`: genera la portada con el código de main y verifica que el HTML y el service worker siguen intactos tras añadir la subruta. La compilación de diagnóstico aísla claves de almacenamiento, cachés e instalación. La publicación normal posterior desde main puede retirar la subruta. No se debe publicar el directorio dist local completo, que también contiene mediciones de trabajo.
