"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
test("el puente conserva las exportaciones y la función principal", () => {
  const bridge = require("../compat/baileys/index.cjs");
  const socket = () => {};
  bridge.initialize({default: socket, proto: {}, generateMessageIDV2: () => "id"});
  assert.equal(bridge.default, socket);
  assert.equal(bridge.generateMessageID(), "id");
});
