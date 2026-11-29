const menu = require("../../lib/menu-es");
module.exports = {
  name: "essentialscommands", alias: ["essentialsc","essentialscommands","essentialc"],
  desc: "Consultar comandos de Herramientas", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Essentials", prefix))
};
