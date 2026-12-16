const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = require('node:fs').readFileSync(__dirname + '/Dabbar.html','utf8');
const script = html.split('<script>')[1].split('</script>')[0];
new vm.Script(script);
const api = vm.runInNewContext(script.split('let rows=')[0] + '\n({valid,selectItems,day,overdue,summary,key})');
const item = {project:'Tienda',ref:'142',decision:'Aprobar',action:'Confirmar',owner:'Ana',date:api.day(),status:'Pendiente',reason:''};
const block = {...item,status:'Bloqueado',reason:'Falta firma'};
const closed = {...item,status:'Cerrado',action:'FINALIZADA',date:api.day(-1)};
const copy = (...items)=>({format:api.key,items});
test('El respaldo conserva acuerdos y admite una lista vacía',()=>{
  assert.ok(api.valid(JSON.parse(JSON.stringify(copy(item,block,closed)))));
  assert.ok(api.valid(copy()));
});
test('Rechaza copias incompatibles y registros inválidos',()=>{
  for(const d of [{},null,{format:'v0',items:[]},copy(null),copy({...block,reason:' '}),copy({...item,date:'2026-02-30'}),copy({...item,owner:''})])assert.ok(!api.valid(d));
});
test('Separa proyectos aunque coincida el ticket y prioriza bloqueos',()=>{
  const a=api.selectItems([closed,item,{...item,project:'Otro'},block],'Tienda');
  assert.equal(a.length,3);assert.equal(a[0],block);assert.equal(a[2],closed);
});
test('Solo se vencen acuerdos abiertos de fechas anteriores',()=>{
  assert.equal(api.overdue(item),false);assert.equal(api.overdue(closed),false);assert.ok(api.overdue({...item,date:api.day(-1)}));
});
test('La daily incluye el motivo y excluye acciones ya cerradas',()=>{
  const s=api.summary([block,closed]);assert.match(s,/Falta firma/);assert.match(s,/Ana/);assert.doesNotMatch(s,/FINALIZADA/);
});
