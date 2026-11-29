const { mku } = require("../../Database/dataschema.js");

module.exports = {
  name: "owner",
  desc: "Consultar propietarios y moderadores",
  alias: ["modlist", "mods", "mod"],
  category: "Core",
  usage: "owner",
  react: "🏅",
  start: async (Yaka, m, { text, prefix }) => {
    try {
      var modlist = await mku.find({ addedMods: "true" });
      var modlistString = "";
      var ownerList = global.owner;
      modlist.forEach((mod) => {
        modlistString += `\n@${mod.id.split("@")[0]}\n`;
      });
      var mention = await modlist.map((mod) => mod.id);
      let xy = modlist.map((mod) => mod.id);
      let yz = ownerList.map((owner) => owner + "@s.whatsapp.net");
      let xyz = xy.concat(yz);

      ment = [ownerList.map((owner) => owner + "@s.whatsapp.net"), mention];
      let textM = `    🧣  *${botName} Moderación*  🧣\n\n`;

      if (ownerList.length == 0) {
        textM = "*No hay propietarios registrados.*";
      }

      for (var i = 0; i < ownerList.length; i++) {
        textM += `\n〽️ @${ownerList[i]}\n`;
      }

      if (modlistString != "") {
        for (var i = 0; i < modlist.length; i++) {
          textM += `\n🎀 @${modlist[i].id.split("@")[0]}\n`;
        }
      }

      if (modlistString != "" || ownerList.length != 0) {
        textM += `\n\n📛 *Evita enviarles mensajes repetidos.*\n\n🎀 Para solicitar ayuda, escribe *${prefix}support* y consulta en el grupo.\n\n*💫 Gracias por usar ${botName}. 💫*\n`;
      }

      return Yaka.sendMessage(
        m.from,
        { video: { url: botVideo },
        gifPlayback: true,
        caption: textM, 
        mentions: xyz },
        { quoted: m }
      );
    } catch (err) {
      console.log(err);
      return Yaka.sendMessage(
        m.from,
        { text: `Ocurrió un error al consultar la lista de moderadores.` },
        { quoted: m }
      );
    }
  },
};