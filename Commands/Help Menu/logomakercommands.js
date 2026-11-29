const menu = require("../../lib/menu-es");
module.exports = {
  name: "logomakercommands", alias: ["logomakerc","logomakercommands","logomaker","logomakersc"],
  desc: "Consultar comandos de Diseño de logotipos", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Logo Maker", prefix))
};
