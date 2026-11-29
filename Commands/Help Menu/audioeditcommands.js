const menu = require("../../lib/menu-es");
module.exports = {
  name: "audiocommands", alias: ["audioc","audiocommands"],
  desc: "Consultar comandos de Edición de audio", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Audio Edit", prefix))
};
