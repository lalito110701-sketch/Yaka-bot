const { mku } = require('../../Database/dataschema.js');
const { sessionSchema } = require('../../Database/index.js');
const { runtime } = require('../../lib/myfunc.js');

module.exports = {
    name: 'stats',
    desc: 'Consultar estadísticas del bot',
    alias: ['info'],
    category: 'Core',
    usage: 'stats',
    react: '📊',
    start: async (Yaka, m, { text, prefix, mentionByTag, pushName, isCreator, participants, modStatus, commands, store, from }) => {
        try {
            if (!isCreator && modStatus !== 'true') {
                return Yaka.sendMessage(m.from, { text: 'Solo mi propietario y mis moderadores pueden utilizar este comando.' }, { quoted: m });
            }

            const [modlist, FetchGC, totalUsers, sessionCount] = await Promise.all([
                mku.find({ addedModeradores: 'true' }),
                Yaka.groupFetchAllParticipating(),
                mku.find({}),
                sessionSchema.countDocuments(),
            ]);

            const groups = Object.entries(FetchGC).map(entry => entry[1]);
            const groupIds = groups.map(v => v.id);
            const modIds = modlist.map(mod => mod.id);
            const cmds = Array.from(commands.values()).filter(v => v.type !== 'hide').length;

            const statsText = generateStatsText(totalUsers.length, 1, groupIds.length, modIds.length, cmds, sessionCount, process.uptime());
            return Yaka.sendMessage(m.from, { text: statsText }, { quoted: m });

        } catch (error) {
            console.error('Error en estadísticas:', error);
            return Yaka.sendMessage(m.from, { text: 'Ocurrió un error al consultar las estadísticas.' }, { quoted: m });
        }
    },
};

function generateStatsText(users, bots, groups, mods, commands, sessions, uptime) {
    return `
*|• ━━━❰⭕ ${botName} ⭕❱━━━ •|*
╠ • ⚓️ Usuarios: ${users}
╠ • 🤖 Bots: ${bots}
╠ • 🤼 Grupos: ${groups}
╠ • 🛃 Moderadores: ${mods}
╠ • 🉑 Comandos: ${commands}
╠ • 🍔 Sesiones: ${sessions}
╠ • 🕒 Tiempo activo: ${runtime(uptime)}
|• ━━━━━━━━━━━━━━`;
}
