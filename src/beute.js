// Jede Wahl verändert den laufenden Kampf. Nach der Niederlage bleibt der letzte Gegenstand.
export const items=[
  {name:'Gluthammer',info:'+7 Stärke bei jedem Schlag',power:7},
  {name:'Eisenfaust',info:'+5 Stärke und 1 Rüstung',power:5,armor:1},
  {name:'Sonnenkeule',info:'+6 Stärke und sofort 8 Leben',power:6,life:8},
  {name:'Morgenrot',info:'Erster Schlag +10, sofort 7 Leben',burst:10,life:7},
  {name:'Feuerschild',info:'+3 Rüstung, sofort 12 Leben',armor:3,life:12},
  {name:'Glutregen',info:'+5 Stärke, sofort 14 Leben',power:5,life:14},
  {name:'Flatter',info:'Greift für 7 an und heilt dich um 2',pet:7,heal:2},
  {name:'Krümel',info:'Greift für 11 an und gibt 1 Rüstung',pet:11,armor:1},
  {name:'Motte',info:'Greift für 5 an und heilt dich um 4',pet:5,heal:4}
];
export const names=['Gluthain','Mondmoor','Roter Acker','Frostwiese'];
export const region=wave=>Math.floor((wave-1)/5)%names.length;
export const choices=wave=>[(wave-1)%3,3+(wave*2+1)%3,6+Math.floor(wave*1.41)%3];
export const validItem=i=>Number.isInteger(i)&&i>=0&&i<items.length;
export function gear(counts){
  const result={power:27,armor:0,burst:0,pet:0,heal:0};
  for(let i=0;i<items.length;i++){
    for(const k of Object.keys(result))result[k]+=(items[i][k]||0)*counts[i];
  }
  return result;
}
export function horde(wave){
  const base=14+wave*4.44+.143*wave*wave+5*Math.floor(wave/5);
  return Array.from({length:20},(_,i)=>Math.round(base+(i%4)*1.69));
}
export function newRun(carry){
  const bag=items.map((_,i)=>+(carry===i));
  return {wave:1,life:100,coins:0,phase:0,age:0,cycle:0,carry,bag,hp:horde(1),launch:Array(20).fill(-1),hurt:0,hit:0};
}
export function select(g,slot){
  if(g.phase!==1||!Number.isInteger(slot)||slot<0||slot>=3)return false;
  const i=choices(g.wave)[slot];
  g.bag[i]++;g.carry=i;g.life=Math.min(100,g.life+(items[i].life||0));
  g.wave++;g.hp=horde(g.wave);g.launch.fill(-1);g.phase=g.age=g.cycle=g.hurt=g.hit=0;
  return true;
}
export const contact=82,cycle=149,collect=142;
export function step(g,kit){
  if(g.phase===1)return;
  g.age++;
  if(g.phase===2)return g.age>=92?'end':null;
  if(g.age===55&&kit.pet){
    for(let i=0;i<20;i++)if((i+g.cycle)%3===0&&g.hp[i]>0)g.hp[i]=Math.max(1,g.hp[i]-kit.pet);
    return 'pet';
  }
  if(g.age===67){
    const threat=7+g.wave*.868+g.wave*g.wave*.042;
    g.hurt=Math.max(1,Math.ceil(threat*g.hp.filter(n=>n>0).length/20)-kit.armor);
    g.life=Math.max(0,g.life-g.hurt);
    if(!g.life){g.phase=2;g.age=0;return 'fall'}
    return 'bite';
  }
  if(g.age===contact){
    g.hit=kit.power+(g.cycle?0:kit.burst);
    for(let i=0;i<g.hp.length;i++){
      if(!g.hp[i])continue;
      g.hp[i]=Math.max(0,g.hp[i]-g.hit);
      if(!g.hp[i])g.launch[i]=g.cycle;
    }
    return 'hit';
  }
  if(g.age===collect){
    const count=g.launch.filter(k=>k===g.cycle).length;
    g.coins+=count;
    if(!g.hp.some(Boolean)){
      g.life=Math.min(100,g.life+4+kit.heal);
      g.phase=1;
      return 'pick';
    }
    if(count)return 'coin';
  }
  if(g.age===cycle){g.cycle++;g.age=g.hurt=g.hit=0}
}
