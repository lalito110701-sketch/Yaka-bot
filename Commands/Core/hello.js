const menu = require("../../lib/menu-es");
module.exports = {
  name: "hi", alias: ["hello", "moshimoshi", "yoo", "konichiwa", "konnichiwa"],
  desc: "Saludar al bot", react: "💜", category: "Core",
  start: async (Yaka, m, {prefix, pushName, args, commands}) => {
    if (args[0]) return m.reply(menu.info(commands, args[0], prefix));
    const hour = Number(new Intl.DateTimeFormat("es-MX", {hour:"numeric", hourCycle:"h23", timeZone:process.env.TZ || "America/Mexico_City"}).format(new Date()));
    const greeting = hour < 12 ? "¡Buenos días! (Ohayō)" : hour < 18 ? "¡Buenas tardes! (Konnichiwa)" : "¡Buenas noches! (Konbanwa)";
    return m.reply(greeting + " " + (pushName || "viajero") + " 💜\nSoy *" + (global.botName || "Yaka") + "*.\nEscribe " + prefix + "ayuda para ver mis comandos.");
  }
};
