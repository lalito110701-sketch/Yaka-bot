module.exports = {
    name: "support",
    alias: ["supportgc"],
    desc: "Obtener el enlace de soporte",
    cool:3,
    react: "🥺",
    category: "Core",
    start: async(Yaka, m,{pushName}) => {
        m.reply(`Revisa tu chat privado, *${pushName}* Senpai !\n`)
        let botpic = botImage1
        let txt = `Enlace:* ${suppL}\n\n*Nota:* Evita el spam y no escribas a los administradores sin su permiso. Solicita ayuda en el grupo.\n\n*Gracias por usar Yaka.*`
        await Yaka.sendMessage(m.sender,{image:{url:botpic}, caption:txt},{quoted:m})
    }
}
