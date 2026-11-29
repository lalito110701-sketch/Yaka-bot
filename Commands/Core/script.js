const axios = require('axios')
const fs = require('fs')

module.exports = {
    name: "script",
    alias: ["repo","sc","sourcecode"],
    desc: "Obtener el código fuente",
    react: "📃",
    category: "Core",
    
     start: async(Yaka, m,{pushName,prefix}) => {
        let picURL = fs.readFileSync('./Page/yaka.jpg')
        let repoInfo = await axios.get('https://api.github.com/repos/lalito110701-sketch/Yaka-bot')
        let repo = repoInfo.data
        let txt = `      ⭕️ *| Código fuente de YAKA BOT |* ⭕️\n\n*🔄 Forks:* ${repo.forks_count}\n*⭐ Estrellas:* ${repo.stargazers_count}\n*📜 Licencia:* ${repo.license.name}\n*📁 Tamaño:* ${(repo.size/1024).toFixed(2)} MB\n*📅 Última actualización:* ${repo.updated_at}\n\n*❝ Gracias por utilizar *Y A K A - B O T.* ❞\n\n*©️ 𝖄𝖆𝖐𝖆𝖘𝖍𝖎 - 2023*\nhttps://github.com/lalito110701-sketch/Yaka-bot`
        await Yaka.sendMessage(m.from,{image:picURL, caption:txt},{quoted:m});
    }
}
