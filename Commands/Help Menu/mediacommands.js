const menu = require("../../lib/menu-es");
module.exports = {
  name: "mediacommands", alias: ["mediac","mediacommands"],
  desc: "Consultar comandos de Multimedia", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Media", prefix))
};
