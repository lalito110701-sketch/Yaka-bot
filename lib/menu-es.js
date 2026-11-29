"use strict";
const aliases = require("./aliases-es");
const categories = [
  [
    "Core",
    "Básicos",
    "corecommands"
  ],
  [
    "Group",
    "Administración de grupos",
    "groupcommands"
  ],
  [
    "Mods",
    "Moderación",
    "modcommands"
  ],
  [
    "Fun",
    "Diversión",
    "funcommands"
  ],
  [
    "Media",
    "Multimedia",
    "mediacommands"
  ],
  [
    "Search",
    "Búsquedas",
    "searchcommands"
  ],
  [
    "Utilities",
    "Utilidades",
    "utilitiescommands"
  ],
  [
    "Image Manipulation",
    "Edición de imágenes",
    "imageeditcommands"
  ],
  [
    "Audio Edit",
    "Edición de audio",
    "audiocommands"
  ],
  [
    "Essentials",
    "Herramientas",
    "essentialscommands"
  ],
  [
    "Weeb",
    "Anime",
    "weebcommands"
  ],
  [
    "Reactions",
    "Reacciones",
    "reactioncommands"
  ],
  [
    "Logo Maker",
    "Diseño de logotipos",
    "logomakercommands"
  ],
  [
    "RPG",
    "Aventura y RPG",
    "minecraftcommands"
  ],
  [
    "Economy",
    "Economía",
    "economycommands"
  ]
];
const descriptions = {
  "help": "Consultar el menú de comandos",
  "hi": "Saludar al bot",
  "stats": "Consultar estadísticas del bot",
  "owner": "Consultar propietarios y moderadores",
  "support": "Obtener el enlace de soporte",
  "ping": "Comprobar si el bot responde",
  "rank": "Consultar nivel y experiencia",
  "script": "Obtener el código fuente",
  "botupdate": "Consultar la última actualización",
  "couplepp": "Obtener imágenes de perfil en pareja",
  "uptime": "Consultar tiempo de actividad",
  "charlist": "Listar los personajes disponibles",
  "setcharacter": "Cambiar el personaje del bot (moderación)",
  "admins": "Mencionar a los administradores",
  "announce": "Enviar un anuncio al grupo",
  "antilinkgc": "Configurar el filtro de enlaces",
  "setgcname": "Cambiar el nombre del grupo",
  "chatbotgc": "Configurar las respuestas automáticas",
  "delete": "Eliminar un mensaje",
  "demote": "Retirar permisos de administrador",
  "grouplink": "Consultar el enlace del grupo",
  "cmd": "Activar o desactivar el bot en el grupo",
  "gcinfo": "Consultar información del grupo",
  "group": "Configurar el grupo",
  "promote": "Otorgar permisos de administrador",
  "remove": "Expulsar un integrante",
  "welcome": "Configurar bienvenidas y despedidas",
  "revoke": "Restablecer el enlace del grupo",
  "setgcdesc": "Cambiar la descripción del grupo",
  "setppgc": "Cambiar la foto del grupo",
  "tagall": "Mencionar a los integrantes",
  "report": "Reportar un problema",
  "leave": "Solicitar que el bot salga del grupo",
  "modeswitch": "Cambiar el modo de funcionamiento",
  "wallet": "Consultar saldo de la cartera",
  "bank": "Consultar saldo bancario",
  "daily": "Recibir recompensa diaria",
  "transfer": "Transferir monedas virtuales",
  "shop": "Consultar la tienda del juego",
  "inventory": "Consultar inventario del juego",
  "deposit":"Depositar monedas virtuales",
  "withdraw":"Retirar monedas virtuales",
  "capacity":"Ampliar capacidad bancaria",
  "leaderboard":"Consultar la clasificación virtual",
  "reg-inv":"Registrar un inventario",
  "mine":"Recolectar recursos",
  "hunt2":"Recolectar recursos con una herramienta",
  "buy":"Comprar herramientas",
  "gamble":"Juego de direcciones con monedas virtuales",
  "slot":"Juego de símbolos con monedas virtuales",
  "rob":"Juego de robo (deshabilitado temporalmente)"
};
const omitted = new Set(["eval", "stalk", "nsfw", "nsfwmenu", "oppai", "broadcast"]);
function visible(cmd) {
  return cmd && cmd.type !== "hide" && !omitted.has(String(cmd.name).toLowerCase()) && String(cmd.category).toLowerCase() !== "nsfw";
}
function resolve(commands, name) {
  const key = String(name || "").toLowerCase();
  const target = aliases[key] || key;
  return commands.get(key) || [...commands.values()].find(c => (c.alias || []).some(a => String(a).toLowerCase() === key)) ||
    commands.get(target) || [...commands.values()].find(c => (c.alias || []).some(a => String(a).toLowerCase() === target));
}
function preferred(name) { return Object.keys(aliases).find(a => aliases[a] === name && a !== name) || name; }
function displayName(cmd, commands) {
  const alias = preferred(cmd.name);
  return resolve(commands, alias) === cmd ? alias : cmd.name;
}
function info(commands, name, prefix) {
  const cmd = resolve(commands, name);
  if (!visible(cmd)) return "No encontré ese comando en el menú.";
  const extra = Object.keys(aliases).filter(a => a !== cmd.name && aliases[a] === cmd.name && resolve(commands, a) === cmd);
  const all = [...new Set([cmd.name, ...(cmd.alias || []), ...extra])];
  return ["*ℹ️ Información del comando*", "Comando: " + prefix + displayName(cmd, commands),
    "Alias: " + all.map(a => prefix + a).join(", "),
    descriptions[cmd.name] ? "Descripción: " + descriptions[cmd.name] : "",
    cmd.cool ? "Espera: " + cmd.cool + " segundos" : "",
    cmd.usage ? "Uso: " + String(cmd.usage).replace(/%prefix/gi, prefix).replace(/%command/gi, cmd.name).replace(/%text/gi, "") : ""
  ].filter(Boolean).join("\n");
}
function main(commands, prefix, uptime) {
  const rows = categories.filter(c => resolve(commands, c[2])).map(c => "• " + c[1] + ": *" + prefix + preferred(c[2]) + "*");
  return ["🌸 *" + (global.botName || "Yaka") + " — MENÚ PRINCIPAL*", "¡Hola, viajero!", ...rows, "",
    "Personajes: " + prefix + "personajes",
    "Consulta: " + prefix + "ayuda <comando>",
    uptime ? "Tiempo activo: " + uptime : "", "Créditos: Yakashi13 / Atlas-MD"].filter(Boolean).join("\n");
}
function section(commands, group, prefix) {
  const title = categories.find(c => c[0] === group)?.[1] || group;
  const entries = (commands.list?.[group.toLowerCase()] || []).filter(c => visible(c) && commands.get(c.name) === c);
  const rows = entries.map(c => "• *" + prefix + displayName(c, commands) + "*" + (descriptions[c.name] ? " — " + descriptions[c.name] : ""));
  return ["*🌸 " + title + "*", ...(rows.length ? rows : ["No hay comandos disponibles en esta categoría."]), "", "Detalles: " + prefix + "ayuda <comando>", "Volver: " + prefix + "ayuda"].join("\n");
}
module.exports = { resolve, visible, main, section, info, descriptions, displayName };
