"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const menu = require("../lib/menu-es");
const characters = require("../lib/characters-es");
const remove = {name:"remove",alias:["rem"],category:"Group"};
const kick = {name:"kick",alias:[],category:"Reactions"};
const help = {name:"help",alias:["menu"],category:"Core"};
const group = {name:"groupcommands",alias:["grpc"],category:"Help Menu"};
const hidden = {name:"hidden",type:"hide",category:"Group"};
function registry() {
  const commands = new Map([remove,kick,help,group,hidden].map(c=>[c.name,c]));
  commands.list = {group:[remove,hidden]};
  return commands;
}
test("expulsar resuelve remove, nunca kick",()=>{
  const commands=registry();
  assert.equal(menu.resolve(commands,"expulsar"),remove);
  assert.equal(menu.resolve(commands,"kick"),kick);
  assert.equal(menu.resolve(commands,"menu"),help);
});
test("los menús usan el registro real y excluyen comandos ocultos",()=>{
  const commands=registry();
  assert.match(menu.main(commands,".","1m"),/\.grupos/);
  assert.doesNotMatch(menu.main(commands,".","1m"),/\.economia/);
  assert.match(menu.section(commands,"Group","."),/\.expulsar/);
  assert.doesNotMatch(menu.section(commands,"Group","."),/hidden/);
  assert.match(menu.info(commands,"expulsar","."),/Expulsar un integrante/);
});
test("un alias preexistente conserva su prioridad",()=>{
  const commands=registry();
  const original={name:"original",alias:["expulsar"]};
  commands.set(original.name,original);
  assert.equal(menu.resolve(commands,"expulsar"),original);
  assert.equal(menu.displayName(remove,commands),"remove");
});
test("personajes: listado, validación y selección de respaldo",()=>{
  global.charID0={botName:"Yaka",botImage1:"a"};
  global.charID23={botName:"Mitsuri",botImage1:"b"};
  try {
    assert.deepEqual(characters.list().map(c=>c.id),[0,23]);
    assert.equal(characters.get("23").config.botName,"Mitsuri");
    assert.equal(characters.get("23x"),undefined);
    assert.equal(characters.apply("invalid").id,0);
    assert.equal(global.botName,"Yaka");
  } finally {delete global.charID0;delete global.charID23;delete global.botName;delete global.botImage1;}
});
test("abrir o cerrar grupo exige permisos de ambos administradores",async()=>{
  const cmd = require("../Commands/Group/group");
  global.mess = {grouponly:"grupo",useradmin:"usuario",botadmin:"bot"};
  let calls=0; const Yaka={groupSettingUpdate:async()=>{calls++}};
  const m={isGroup:true,from:"g",reply:async()=>{}};
  try {
    await cmd.start(Yaka,m,{isAdmin:false,isBotAdmin:true,args:["cerrar"]});
    await cmd.start(Yaka,m,{isAdmin:true,isBotAdmin:false,args:["cerrar"]});
    assert.equal(calls,0);
    await cmd.start(Yaka,m,{isAdmin:true,isBotAdmin:true,args:["cerrar"]});
    assert.equal(calls,1);
  } finally {delete global.mess;}
});
