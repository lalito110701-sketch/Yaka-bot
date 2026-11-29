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
