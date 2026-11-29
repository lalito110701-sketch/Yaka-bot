const menu = require("../../lib/menu-es");
module.exports = {
  name: "help", alias: ["menu", "h", "helpm", "helpmenu"],
  desc: "Consultar el menú de comandos", react: "🤖", category: "Core",
  start: async (Yaka, m, { prefix, args, commands, uptime }) =>
    m.reply(args[0] ? menu.info(commands, args[0], prefix) : menu.main(commands, prefix, uptime))
};
