"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const EventEmitter = require("node:events");
const createStore = require("../lib/message-store");
const msg = (id, jid = "a") => ({ key: { id, remoteJid: jid }, message: { conversation: id } });
test("almacén acotado y búsqueda por conversación", async () => {
  const store = createStore(2);
  store.remember(msg("1")); store.remember(msg("2")); store.remember(msg("2", "b"));
  assert.equal(await store.loadMessage("a", "1"), undefined);
  assert.equal((await store.loadMessage("a", "2")).message.conversation, "2");
  assert.equal((await store.loadMessage("b", "2")).key.remoteJid, "b");
});
test("ignora sincronización antigua y eventos de reenvío solicitado", async () => {
  const store = createStore(); const ev = new EventEmitter(); store.bind(ev);
  ev.emit("messages.upsert", {type:"append", messages:[msg("old")]});
  ev.emit("messages.upsert", {type:"notify", requestId:"x", messages:[msg("fake")]});
  ev.emit("messages.upsert", {type:"notify", messages:[msg("new")]});
  assert.equal(await store.loadMessage("a","old"), undefined);
  assert.equal(await store.loadMessage("a","fake"), undefined);
  assert.ok(await store.loadMessage("a","new"));
});
