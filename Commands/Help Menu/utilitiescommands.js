const menu = require("../../lib/menu-es");
module.exports = {
  name: "utilitiescommands", alias: ["utilitiesc","utilitiscommands"],
  desc: "Consultar comandos de Utilidades", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Utilities", prefix))
};
