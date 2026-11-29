const menu = require("../../lib/menu-es");
module.exports = {
  name: "funcommands", alias: ["func","funcommands"],
  desc: "Consultar comandos de Diversión", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Fun", prefix))
};
