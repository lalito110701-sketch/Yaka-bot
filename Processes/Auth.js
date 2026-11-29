const { initAuthCreds, BufferJSON, proto } = require("@adiwajshing/baileys");
const Database = require("./Database");
const legacy = {
  "pre-key": "preKeys", session: "sessions", "sender-key": "senderKeys",
  "app-state-sync-key": "appStateSyncKeys", "app-state-sync-version": "appStateVersions",
  "sender-key-memory": "senderKeyMemory"
};
module.exports = class Authentication {
  constructor(sessionId) { this.sessionId = sessionId; this.DB = new Database(); }
  getAuthFromDatabase = async () => {
    const stored = await this.DB.getSession(this.sessionId);
    const parsed = stored?.session ? JSON.parse(stored.session, BufferJSON.reviver) : {};
    const creds = parsed.creds || initAuthCreds();
    const keys = parsed.keys || {};
    const filter = { sessionId: this.sessionId };
    let pending = Promise.resolve();
    let closed = false;
    const saveState = () => {
      if (closed) return Promise.resolve();
      const snapshot = JSON.stringify({ creds, keys }, BufferJSON.replacer);
      const operation = pending.catch(() => {}).then(() =>
        this.DB.session.updateOne(filter, { $set: { session: snapshot } }, { upsert: true })
      );
      pending = operation;
      return operation;
    };
    const clearState = async () => {
      closed = true;
      await pending.catch(() => {});
      await this.DB.session.deleteOne(filter);
    };
    if (!stored?.session) await saveState();
    return {
      state: {
        creds,
        keys: {
          get: async (type, ids) => {
            const bucket = keys[legacy[type] || type] || {};
            return Object.fromEntries(ids.flatMap(id => {
              let value = Object.hasOwn(bucket, id) ? bucket[id] : undefined;
              if (value == null) return [];
              if (type === "app-state-sync-key") {
                value = proto.Message.AppStateSyncKeyData.fromObject(value);
              }
              return [[id, value]];
            }));
          },
          set: async data => {
            for (const [type, entries] of Object.entries(data)) {
              const name = legacy[type] || type;
              if (!Object.hasOwn(keys, name)) keys[name] = Object.create(null);
              for (const [id, value] of Object.entries(entries || {})) {
                if (value == null) delete keys[name][id];
                else Object.defineProperty(keys[name], id, {
                  value, enumerable: true, configurable: true, writable: true
                });
              }
            }
            await saveState();
          }
        }
      },
      saveState, clearState
    };
  };
};
