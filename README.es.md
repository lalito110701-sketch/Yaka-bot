# Yaka Bot — adaptación al español (preliminar)

Proyecto derivado de [Yakashi13/Yaka-bot](https://github.com/Yakashi13/Yaka-bot), basado en Atlas-MD de FantoX001. Se conserva la licencia AGPL-3.0 y los créditos originales.

## Estado

Esta rama es experimental. Se han traducido mensajes del núcleo y bienvenida y se han añadido alias iniciales. **No se ha completado la migración de Baileys ni la traducción de todos los comandos. No está lista para producción.**

## Configuración privada

Copia `.env.example` a `.env`. Configura una base MongoDB propia, un SESSION_ID aleatorio de al menos 24 caracteres y MODS con los números autorizados. No publiques el archivo ni compartas el QR. Las credenciales anteriores podrían estar expuestas en el historial: deben revocarse por sus titulares. El endpoint web QR está deshabilitado salvo ENABLE_WEB_QR=true; no se recomienda habilitarlo en una red pública. El chatbot externo requiere credenciales propias y envía texto al proveedor si se activa.

## Alias iniciales

`.ayuda`, `.personajes`, `.propietario`, `.soporte`, `.moderadores`, `.saldo`, `.diario`, `.nivel`, `.expulsar`, `.bienvenida`. Su disponibilidad depende de que exista el comando original correspondiente. Los alias no cambian permisos.

## Trabajo pendiente

- Inventariar todos los comandos y traducir sus respuestas y descripciones.
- Migrar las APIs de Baileys, autenticación, almacenamiento y mensajes interactivos; no basta con actualizar package.json.
- Auditar bases de datos, dependencias, servicios externos y credenciales restantes.
- Ejecutar pruebas automatizadas, instalación limpia y pruebas de conexión con una cuenta de prueba.
- Documentar despliegue reproducible tras validar la migración.

WhatsApp no ofrece soporte para este cliente no oficial; la cuenta puede ser suspendida. No usar para spam ni automatización sin autorización.
