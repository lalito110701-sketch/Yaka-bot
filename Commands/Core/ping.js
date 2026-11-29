module.exports = {
  name: "ping", alias: ["test", "live", "fuck", ".", "xxx", "sexo", "..."],
  desc: "Comprobar si el bot responde", cool: 3, react: "🈁", category: "Core",
  start: async (Yaka, m, {pushName}) => m.reply("🏓 ¡Pong! Estoy en línea, " + (pushName || "viajero") + ".")
};
