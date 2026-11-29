const os = require("os");
module.exports = {
    name: "uptime",
    alias: ["alive", "up", "time", "server", "runtime", "run"],
    desc: "Consultar tiempo de actividad",
    cool: 3,
    react: "👻",
    category: "Core",
    start: async (Yaka, m, { uptime, prefix }) => {
      const loadavg = os.loadavg();
      const cpu = {
        model: os.cpus()[0].model,
        speed: `${os.cpus()[0].speed} MHz`,
        cores: os.cpus().length,
      };
      const memTotal = Math.round(os.totalmem() / (1024 ** 2));
      const memFree = Math.round(os.freemem() / (1024 ** 2));
      const memUsed = memTotal - memFree;
      // const network = os.networkInterfaces();
  
      //const message = `*${Yaka.user.name}* is up and running!\n\n` +
        const message = `*${botName}* está en línea.\n\n` +
        `⭕ Tiempo activo : *${uptime}*\n` +
        `| • ━━━━━━━━━━━━━━━━━━━━\n` +
        `⭕ Carga promedio : *${loadavg}*\n` +
        `| • ━━━━━━━━━━━━━━━━━━━━\n` +
        `⭕ 𝐂𝐏𝐔 : *${cpu.model} (${cpu.cores} núcleos a ${cpu.speed})*\n` +
        `| • ━━━━━━━━━━━━━━━━━━━━\n` +
        `⭕ Memoria : *${memUsed} MB usados / ${memTotal} MB total*\n` +
        `| • ━━━━━━━━━━━━━━━━━━━━\n`;
        // `• Network: ${JSON.stringify(network)}`;
  
      await Yaka.sendMessage(m.from, { text: message }, { quoted: m });
      },
    };
