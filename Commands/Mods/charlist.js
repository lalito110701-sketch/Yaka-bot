const characters = require("../../lib/characters-es");
module.exports = {
  name: "charlist", alias: ["characterlist", "botcharacterlist"],
  desc: "Consultar la lista de personajes", category: "Mods", usage: "personajes", react: "🧝‍♀️",
  start: async (Yaka, m, {prefix}) => {
    const rows = characters.list().map(({id, config}) => "╠ • " + id + " — " + config.botName);
    return m.reply(["*🌸 PERSONAJES DE YAKA*", ...rows, "", "Cambiar: " + prefix + "personaje <número> (propietario o moderador)"].join("\n"));
  }
};
