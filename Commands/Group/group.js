module.exports = {
  name:"group", alias:["gc","group open"], desc:"Abrir o cerrar el grupo", category:"Group", usage:"group abrir/cerrar", react:"👹",
  start: async (Yaka,m,{prefix,isBotAdmin,isAdmin,args}) => {
    if (!m.isGroup) return m.reply(mess.grouponly);
    if (!isAdmin) return m.reply(mess.useradmin);
    if (!isBotAdmin) return m.reply(mess.botadmin);
    const mode = String(args[0] || "").toLowerCase();
    const open = ["open","abrir"].includes(mode);
    const close = ["close","cerrar"].includes(mode);
    if (!open && !close) return m.reply("Usa " + prefix + "group abrir o " + prefix + "group cerrar.");
    await Yaka.groupSettingUpdate(m.from, open ? "not_announcement" : "announcement");
    return m.reply(open ? "Grupo abierto: todos pueden escribir." : "Grupo cerrado: solo administradores pueden escribir.");
  }
};
