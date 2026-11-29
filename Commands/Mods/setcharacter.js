const { mkchar } = require("../../Database/dataschema.js");
const characters = require("../../lib/characters-es");
module.exports = {
  name: "setcharacter", alias: ["setchar", "setbotcharater", "changechar", "changecharacter", "botchar", "botcharacter"],
  desc: "Cambiar el personaje del bot", category: "core", usage: "personaje <número>", react: "✔️",
  start: async (Yaka, m, {text, prefix, isCreator, modStatus}) => {
    if (!isCreator && modStatus !== "true") return m.reply(mess.botowner);
    const selected = characters.get(text);
    if (!selected) return m.reply("Elige un número válido. Consulta " + prefix + "personajes.");
    try {
      // Actualiza registros duplicados preexistentes sin borrar configuración de otros campos.
      const result = await mkchar.updateMany({id:"1"}, {$set:{seletedCharacter:String(selected.id)}});
      if (result.matchedCount === 0) await mkchar.findOneAndUpdate({id:"1"}, {$set:{seletedCharacter:String(selected.id)}}, {upsert:true});
      characters.apply(selected.id);
    } catch (err) {
      return m.reply("No pude guardar el personaje seleccionado.");
    }
    return m.reply("✨ Personaje activado: *" + selected.config.botName + "* (" + selected.id + ").");
  }
};
