const menu = require("../../lib/menu-es");
module.exports = {
  name: "searchcommands", alias: ["searchc","searchcommands"],
  desc: "Consultar comandos de Búsquedas", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Search", prefix))
};
