module.exports = {
  name: "remove", alias: ["rem"], desc: "Expulsar un integrante del grupo", category:"Group", usage:"expulsar @usuario", react:"👹",
  start: async (Yaka, m, {isBotAdmin, isAdmin, mentionByTag}) => {
    if (!m.isGroup) return m.reply(mess.grouponly);
    if (!isAdmin) return m.reply(mess.useradmin);
    if (!isBotAdmin) return m.reply(mess.botadmin);
    const user = m.quoted?.sender || mentionByTag?.[0];
    if (!user) return m.reply("Menciona a un integrante o responde a su mensaje.");
    try {
      const result = await Yaka.groupParticipantsUpdate(m.from, [user], "remove");
      const status = result?.[0]?.status;
      return m.reply(String(status) === "200" ? "Integrante expulsado correctamente." : "No se pudo confirmar la expulsión.");
    } catch { return m.reply("No pude expulsar al integrante. Comprueba los permisos."); }
  }
};
