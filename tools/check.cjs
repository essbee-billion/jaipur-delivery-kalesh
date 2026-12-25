// No browser or dependency installation required.
const assert=require('node:assert/strict');
global.window=global;
require('../js/jaipurMap');
require('../js/streets');
require('../js/entities');
require('../js/oldCity');
const map=JaipurMap,n=map.NODES;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
for(const [id,node] of Object.entries(n)){
  assert.ok(node.x>0 && node.y>0 && node.x<map.WORLD_WIDTH && node.y<map.WORLD_HEIGHT,id);
  const path=map.findRoadPath(n.winds.x,n.winds.y,node.x,node.y);
  assert.equal(path[0],n.winds,id);
  assert.equal(path.at(-1),node,id);
}
for(const lm of map.LANDMARKS){
  const p=n[lm.node];
  assert.ok(p,lm.name);
  assert.ok(Math.hypot((p.x-map.LAKE_CENTER.x)/365,(p.y-map.LAKE_CENTER.y)/255)>1,lm.name);
  for(const b of map.BUILDINGS)
    assert.ok(p.x+10<b.x || p.y+10<b.y || p.x-10>b.x+b.w || p.y-10>b.y+b.h,lm.name);
}
for(const data of Streets.buildings)assert.ok(data.length>=7 && data.length%2===1 && data.every(Number.isFinite));
for(const id of Object.keys(GameEntities.RIDERS)){
  const player=new GameEntities.Player(id,n.badiChaupar.x+27,n.badiChaupar.y-55);
  player.angle=Math.atan2(n.winds.y-player.y,n.winds.x-player.x);
  assert.equal(map.route(player,n.winds)[0],n.winds);
  let picked=false,delivered=false;
  for(let i=0;i<750;i++){
    player.update(1/90,{up:true},map);
    if(dist(player,n.winds)<98)picked=true;
    if(picked && dist(player,n.subhashChowk)<102){delivered=true;break}
  }
  assert.ok(delivered,id);
  const speed=player.speed;
  player.update(1/90,{down:true},map);
  assert.ok(player.speed<speed);
}
console.log('All junctions connected, stops clear of lake and generated boxes, geometry records valid, opening run and braking passed for all riders.');

const analog = new GameEntities.Player('blinksit',n.winds.x,n.winds.y);
const step = controls => analog.update(1/90,controls,map);
for(let i=0;i<90;i++) step({up:.5});
assert.ok(Math.abs(analog.speed-analog.cfg.maxSpeed*.32)<.01);
while(analog.speed>0) step({down:1});
assert.equal(analog.speed,0);
for(let i=0;i<9;i++) step({down:1});
assert.equal(analog.speed,0);
for(let i=0;i<12;i++) step({down:1});
assert.ok(analog.speed<0);
analog.nitro=.1;
assert.ok(step({up:1,nitro:true}));
for(let i=0;i<140;i++)assert.ok(!step({up:1,nitro:true}));
for(let i=0;i<25;i++)step({up:1});
assert.ok(step({up:1,nitro:true}));
console.log('Analog throttle, brake-to-reverse delay and boost recharge passed.');
