const menu = require("../../lib/menu-es");
module.exports = {
  name: "groupcommands", alias: ["grpc","grpcommands"],
  desc: "Consultar comandos de Administración de grupos", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Group", prefix))
};
