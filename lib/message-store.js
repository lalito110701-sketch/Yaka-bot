"use strict";
// Memoria acotada; no almacena historial antiguo en disco.
module.exports = function createMessageStore(maxMessages = 1000) {
  const messages = new Map();
  const contacts = Object.create(null);
  const cacheKey = (jid, id) => JSON.stringify([jid, id]);
  function remember(message) {
    const { remoteJid, id } = message?.key || {};
    if (!remoteJid || !id || !message.message) return;
    const key = cacheKey(remoteJid, id);
    messages.delete(key);
    messages.set(key, message);
    while (messages.size > maxMessages) messages.delete(messages.keys().next().value);
  }
  return {
    contacts,
    remember,
    async loadMessage(jid, id) { return messages.get(cacheKey(jid, id)); },
    bind(ev) {
      ev.on("messages.upsert", event => {
        if (event.type !== "notify" || event.requestId) return;
        for (const message of event.messages || []) remember(message);
      });
      ev.on("contacts.update", updates => {
        for (const contact of updates || []) {
          if (contact.id) contacts[contact.id] = { ...contacts[contact.id], ...contact };
        }
      });
    }
  };
};
