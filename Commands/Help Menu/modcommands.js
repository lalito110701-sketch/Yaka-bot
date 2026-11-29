const menu = require("../../lib/menu-es");
module.exports = {
  name: "modcommands", alias: ["modc","modcommands"],
  desc: "Consultar comandos de Moderación", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Mods", prefix))
};
