const menu = require("../../lib/menu-es");
module.exports = {
  name: "minecraftcommands", alias: ["minecraftc","minecraftcommands","minecraft"],
  desc: "Consultar comandos de Aventura y RPG", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "RPG", prefix))
};
