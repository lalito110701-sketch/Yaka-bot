const menu = require("../../lib/menu-es");
module.exports = {
  name: "weebcommands", alias: ["weebc","weebcommands"],
  desc: "Consultar comandos de Anime", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Weeb", prefix))
};
