/*▓██   ██▓ ▄▄▄       ██ ▄█▀▄▄▄      
 ▒██  ██▒▒████▄     ██▄█▒▒████▄    
  ▒██ ██░▒██  ▀█▄  ▓███▄░▒██  ▀█▄  
  ░ ▐██▓░░██▄▄▄▄██ ▓██ █▄░██▄▄▄▄██ 
  ░ ██▒▓░ ▓█   ▓██▒▒██▒ █▄▓█   ▓██▒
   ██▒▒▒  ▒▒   ▓▒█░▒ ▒▒ ▓▒▒▒   ▓▒█░
 ▓██ ░▒░   ▒   ▒▒ ░░ ░▒ ▒░ ▒   ▒▒ ░
 ▒ ▒ ░░    ░   ▒   ░ ░░ ░  ░   ▒   
 ░ ░           ░  ░░  ░        ░  ░
 ░ ░                               

Hello,
Thanks for using Yaka bot.
I am,

██╗   ██╗ █████╗ ██╗  ██╗ █████╗ ███████╗██╗  ██╗██╗
╚██╗ ██╔╝██╔══██╗██║ ██╔╝██╔══██╗██╔════╝██║  ██║██║
 ╚████╔╝ ███████║█████╔╝ ███████║███████╗███████║██║
  ╚██╔╝  ██╔══██║██╔═██╗ ██╔══██║╚════██║██╔══██║██║
   ██║   ██║  ██║██║  ██╗██║  ██║███████║██║  ██║██║
   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝
                                                    */
                                                   
require("dotenv").config();
const mongoose = require('mongoose');
mongoose.set('strictQuery', true);

const gg = process.env.MODS || "";
global.owner = gg.split(",").map(v => v.trim()).filter(Boolean);
global.mongodb = process.env.MONGODB;
if (!global.mongodb) throw new Error("Configura MONGODB en tu archivo .env privado");
global.sessionId = process.env.SESSION_ID;
if (!global.sessionId || global.sessionId.length < 24) throw new Error("Configura SESSION_ID con al menos 24 caracteres aleatorios");
global.prefa = process.env.PREFIX || ".";
global.tenorApiKey = process.env.TENOR_API_KEY || "";
global.packname = process.env.PACKNAME || `👹 𝕐𝕒𝕜𝕒ᵐᵈ`;
global.author = process.env.AUTHOR || "by: 𝖄𝖆𝖐𝖆𝖘𝖍𝖎";
global.port = process.env.PORT || "8000";

module.exports = {
  mongodb: global.mongodb,
};

// ---------------------Do Not Modify this part------------------- //

global.mess = {
  jobdone: "¡Listo!",
  useradmin: "Solo los *administradores del grupo* pueden usar este comando, ¡baka!",
  botadmin: "Necesito ser *administrador* del grupo para ejecutar este comando.",
  botowner: "Solo mi *propietario* puede usar este comando, ¡baka!",
  grouponly: "Este comando solo funciona en *grupos*.",
  privateonly: "Este comando solo funciona en *chats privados*.",
  botonly: "¡Solo el propio bot puede usar este comando!",
  waiting: "Espera un momento... (chotto matte)",
  nolink: "Proporciona un *enlace*, por favor.",
  error: "¡Ocurrió un error!",
  banned: `Tienes *restringido* el uso de comandos.\n\nEscribe *${prefa}owner* o *${prefa}support* para solicitar una revisión.`,
  bangc: "Este grupo tiene restringido el uso de comandos.",
  nonsfw: "Este grupo no tiene habilitado ese contenido.",
};

