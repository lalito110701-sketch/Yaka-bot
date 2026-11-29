const menu = require("../../lib/menu-es");
module.exports = {
  name: "economycommands", alias: ["economyc","economycommands","economy"],
  desc: "Consultar comandos de Economía", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Economy", prefix))
};
