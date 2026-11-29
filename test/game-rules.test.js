"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const rules=require("../lib/game-rules");
test("cantidades estrictas, negativas y decimales rechazadas",()=>{
  for(const n of ["-1","1.5","0","1e4","10xyz","Infinity","9007199254740992",""]) assert.equal(rules.amount(n),null);
  assert.equal(rules.amount("100"),100);
  assert.equal(rules.amount("todo",250),250);
  assert.equal(rules.amount("all",0),null);
});
test("ampliaciones conservan los costos reales del código original",()=>{
  assert.deepEqual(rules.bankUpgrade("2"),{capacity:10000,cost:1000});
  assert.deepEqual(rules.bankUpgrade("100000"),{capacity:100000,cost:10000});
  assert.equal(rules.bankUpgrade("4"),null);
});
test("herramientas y recompensas conservan las claves antiguas",()=>{
  assert.equal(rules.toolKey("diamante"),"diamondpickaxe");
  assert.equal(rules.toolKey("woodenaxe"),"woodenaxe");
  assert.equal(rules.toolKey("__proto__"),undefined);
  const reward=rules.loot("diamondpickaxe",()=>0);
  assert.equal(reward.diamonds,7000);
  assert.equal(reward.goldenApple,1);
  const inc=rules.miningUpdate("diamondpickaxe",reward);
  assert.equal(inc["inventory.diamondpickaxe"],-1);
  assert.equal(inc["inventory.diamonds"],7000);
  assert.throws(()=>rules.miningUpdate("invalid",reward));
  assert.throws(()=>rules.miningUpdate("woodenaxe",{wood:-1}));
});
test("premio mayor alcanzable y direcciones bilingües",()=>{
  assert.equal(rules.slotReward("a","a","a","a"),1000);
  assert.equal(rules.slotReward("a","a","a","b"),100);
  assert.equal(rules.direction("izquierda"),"left");
  assert.equal(rules.direction("left"),"left");
  assert.equal(rules.direction("constructor"),null);
});
test("operaciones monetarias permanecen desactivadas sin autorización de pruebas",async()=>{
  const eco=require("../lib/economy-service");
  const previous=process.env.ENABLE_ECONOMY_MUTATIONS;
  delete process.env.ENABLE_ECONOMY_MUTATIONS;
  try{
    assert.equal(eco.enabled(),false);
    await assert.rejects(eco.move("fake","100","withdraw"),/ECONOMIA_DESACTIVADA/);
    await assert.rejects(eco.transfer("a","b","100"),/ECONOMIA_DESACTIVADA/);
  }finally{if(previous===undefined)delete process.env.ENABLE_ECONOMY_MUTATIONS;else process.env.ENABLE_ECONOMY_MUTATIONS=previous;}
});
