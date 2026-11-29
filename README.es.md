# Yaka Bot — adaptación al español (preliminar)

Proyecto derivado de [Yakashi13/Yaka-bot](https://github.com/Yakashi13/Yaka-bot), basado en Atlas-MD de FantoX001. Se conserva la licencia AGPL-3.0 y los créditos originales.

## Estado

Esta rama es experimental. Se han traducido mensajes del núcleo y bienvenida y se han añadido alias iniciales. Se añadió una migración experimental a Baileys 6.7.24 mediante un puente CommonJS/ESM. **No está lista para producción: faltan la instalación limpia, la auditoría y las pruebas reales.**

## Configuración privada

Copia `.env.example` a `.env`. Configura una base MongoDB propia, un SESSION_ID aleatorio de al menos 24 caracteres y MODS con los números autorizados. No publiques el archivo ni compartas el QR. Las credenciales anteriores podrían estar expuestas en el historial: deben revocarse por sus titulares. El endpoint web QR está deshabilitado salvo ENABLE_WEB_QR=true; no se recomienda habilitarlo en una red pública. El chatbot externo requiere credenciales propias y envía texto al proveedor si se activa.

## Alias iniciales

`.ayuda`, `.personajes`, `.propietario`, `.soporte`, `.moderadores`, `.saldo`, `.diario`, `.nivel`, `.expulsar`, `.bienvenida`. Su disponibilidad depende de que exista el comando original correspondiente. Los alias no cambian permisos.

## Trabajo pendiente

- Inventariar todos los comandos y traducir sus respuestas y descripciones.
- Validar la migración de Baileys y adaptar mensajes interactivos antiguos, identificadores y todos los módulos que dependan de interfaces eliminadas.
- Auditar bases de datos, dependencias, servicios externos y credenciales restantes.
- Ejecutar pruebas automatizadas, instalación limpia y pruebas de conexión con una cuenta de prueba.
- Documentar despliegue reproducible tras validar la migración.

WhatsApp no ofrece soporte para este cliente no oficial; la cuenta puede ser suspendida. No usar para spam ni automatización sin autorización.

## Instalación experimental (solo desarrollo)

Usa Node.js 22 LTS. Ejecuta `npm install` (no `npm ci`: el lockfile de la rama original todavía no se ha regenerado), después `npm test` y `npm run check:baileys`. No inicies el bot si falla alguna comprobación. El arranque previsto es `npm start`, no `node index.js`. Usa una base MongoDB nueva y un identificador de sesión distinto de cualquier sesión anterior. No despliegues todavía en producción. El almacén temporal no descarga historial y mantiene los últimos 1000 mensajes observados.

La elección de 6.7.24 busca una transición conservadora; no implica que todas las vulnerabilidades estén resueltas. Consulta https://github.com/WhiskeySockets/Baileys/security/advisories antes de desplegar.

## Fase 3: menús y personajes

Menú principal y 15 submenús dinámicos, 53 alias iniciales y 24 personajes originales (IDs 0 a 23). Ejemplos: `.ayuda`, `.ayuda expulsar`, `.grupos`, `.hola`, `.personajes`, `.personaje 18` (solo propietario/moderador), `.bienvenida activar`, `.expulsar @usuario` (solo administrador del grupo), `.group cerrar`. Los comandos ingleses compatibles permanecen disponibles. Se muestran solamente descripciones españolas revisadas; otros comandos aún pueden contestar en inglés.

Por seguridad, esta rama no carga la categoría NSFW, el activador de dicho contenido, la búsqueda masiva de números, la ejecución arbitraria de JavaScript ni Oppai. El código original permanece en el historial y main. No se ha auditado el resto de funciones de terceros. Los menús de texto evitan la dependencia de botones obsoletos. Las pruebas de localización están en test/localization.test.js y se ejecutan con npm test; aún no se han ejecutado sobre un checkout completo.

## Fase 4: economía virtual y RPG

Se localizaron los 11 módulos económicos y los 6 módulos RPG. Nuevos alias: depositar, retirar, capacidad, clasificacion, registrar, minar, comprar, direccion, tragamonedas y robo. Los precios de herramientas, moneda interna y recompensas mineras originales se conservan; las cantidades deben ser enteros positivos (máximo 1,000 millones por operación). La recompensa diaria se mantiene en 500 monedas. La ampliación bancaria usa los importes efectivos del código anterior: 100/1,000/10,000 monedas por 1,000/10,000/100,000 espacios. El premio mayor del juego de símbolos ahora se evalúa antes de los premios parciales, haciendo posible el resultado que el código original anunciaba pero nunca alcanzaba. El robo ficticio se mantiene deshabilitado hasta incorporar participación voluntaria.

Los campos de inventario y el identificador económico `cara` no se renombraron. La minería utiliza una actualización condicional atómica. Depósitos y retiros se implementaron como una sola actualización condicional; transferencias y compras requieren transacciones MongoDB en un replica set (por ejemplo Atlas) y una sola base lógica para RPG y economía. **ENABLE_ECONOMY_MUTATIONS=false** por defecto: no habilitar en producción. No se pudo verificar todavía la estructura efectiva del paquete externo discord-mongoose-economy; el servicio comprueba los campos esperados antes de escribir y falla si no existen. El bloqueo de la recompensa diaria es local al proceso: no garantiza exclusión entre múltiples instancias. Se recomienda validar contra una base de prueba nueva, verificar índices únicos de usuarios, probar errores y rollback y generar respaldo antes de cualquier migración real. No se han realizado operaciones en ninguna base de datos de usuarios.
