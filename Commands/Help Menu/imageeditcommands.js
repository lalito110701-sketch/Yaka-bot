const menu = require("../../lib/menu-es");
module.exports = {
  name: "imageeditcommands", alias: ["imageeditc","imageeditcommands"],
  desc: "Consultar comandos de Edición de imágenes", react: "⭕", category: "Help Menu",
  start: async (Yaka, m, {prefix, args, commands}) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.section(commands, "Image Manipulation", prefix))
};
