import * as T from 'three';
import {PI,TAU,sin,cos,min,max,sqrt,abs,floor,round,hypot,clamp,smooth,mix,vec,scene,camera,renderer,state,random,run,tap,$,setText,sound,ambience,impact,moment,finish,flash,view,net,project,load,store} from './engine.js';
import {group,mesh,mat,unlit,box,rod,disc,torus,orb,loft,span,grid,shade,paint,instances,glow,motes,world,tube,bake,noiseMap} from './art.js';
import {sparks} from './knight.js';
import {items,choices,region,names,validItem,gear,newRun,select,contact,cycle,collect,step} from './beute.js';

const rng=random(1157),raw=noiseMap(128,970);
const clay=tint=>mat(tint,{bumpMap:raw,bumpScale:.061,roughness:.846});
const bark=clay(0x56372e),coal=clay(0x251e30),cream=clay(0xffedb5),twig=clay(0x785337),gold=clay(0xffac2a),ruby=clay(0xd63837);
const pupil=unlit(0x110e23),white=unlit(0xfffee4,{toneMapped:false}),hot=unlit(0xff7b0e,{toneMapped:false}),core=unlit(0xffeb78,{toneMapped:false});
const arena=group(),enemies=[],friends=[],torches=[],tokens=[],stages=[],cards=[],locales=[];
let key,hero,shadePool,circle,kick,splash,fire,spark,embers,treeRock,baseLight,grass,pebbles;
let g,kit,record,stamp,latest,gift,sceneIndex;
const colorSets=[
  [0x303d31,0x658842,0xffb762,0x279056,0xffc680],
  [0x164850,0x23a1a1,0x73edff,0x668ad3,0x91f7f7],
  [0x824433,0xe27532,0xff6339,0xc65829,0xffad6a],
  [0x64879a,0xcee1f7,0x9fe5ff,0x62a09c,0xc6f5ff]
];
const polar=(a,r,y=0)=>vec(sin(a)*r,y,cos(a)*r);
function face(root,z,y,d=.245,r=.102,cheeks=false){
  for(const s of [-1,1]){
    orb(root,pupil,r,r*1.243,.046,s*d,y,z,11);
    orb(root,white,.032,.037,.019,s*d+.025,y+.041,z+.044,8);
    if(cheeks)orb(root,ruby,.086,.038,.033,s*(d+.131),y-.093,z-.074,9);
  }
  tube(root,pupil,[vec(-.074,y-.135,z+.032),vec(0,y-.165,z+.042),vec(.074,y-.135,z+.032)],.02,6,9);
}
function champion(){
  const root=group(),torso=group(root,0,.68,0),coat=group(torso),faceRig=group(torso,0,.77,.081);
  const cyan=clay(0x338c92),mitt=clay(0xa34b35),boots=[],hands=[];
  loft(coat,cyan,[[-.38,.22,.21],[-.26,.49,.351],[.12,.467,.381],[.53,.39,.33],[.64,.211,.214]],14);
  loft(coat,coal,[[-.133,.503,.392],[.013,.512,.41]],16);
  disc(coat,gold,.12,.099,0,-.071,.39,10).rotation.x=PI/2;
  for(let i=0;i<3;i++)torus(coat,ruby,.397+i*.016,.089,0,.387+i*.064,0).rotation.x=PI/2;
  tube(coat,ruby,[vec(.356,.428,-.17),vec(.53,.45,-.486),vec(.51,.3,-.654),vec(.69,.31,-.86)],.11,9);
  orb(faceRig,cream,.577,.493,.528,0,.133,.067,21);
  face(faceRig,.547,.094,.218,.088,true);
  const hat=loft(faceRig,cyan,[[.207,.602,.551],[.314,.631,.616],[.515,.601,.612],[.723,.481,.434,-.107],[.876,.31,.324,-.24],[.948,.18,.18,-.34],[.933,0,0,-.548]],20);
  hat.rotation.x=-.072;
  const band=torus(faceRig,gold,.565,.073,0,.321,.023,28);band.rotation.x=PI*.5-.076;
  orb(faceRig,hot,.102,.127,.067,0,.41,.631);
  orb(faceRig,ruby,.194,.211,.189,-.481,.962,-.07);
  for(const s of [-1,1]){
    const ear=loft(faceRig,cream,[[0,.174,.14],[.21,.161,.152],[.341,.14,.118],[.444,.063,.078],[.486,0]],10,s*.418,.381,-.048);
    ear.rotation.z=-s*.873;
    const foot=group(root,s*.261,.372,0);
    orb(foot,coal,.178,.239,.181,0,.004,0);
    orb(foot,mitt,.221,.199,.33,0,-.191,.094);
    orb(foot,gold,.093,.05,.083,0,-.13,.345);
    bake(foot);boots.push(foot);
    const arm=group(torso,s*.392,.312,.08);
    orb(arm,cyan,.186,.165,.271,s*.037,-.063,.138);
    orb(arm,mitt,.215,.194,.207,s*.076,-.086,.375);
    orb(arm,cream,.102,.128,.116,-s*.058,-.043,.445);
    bake(arm);hands.push(arm);
  }
  const hammer=group(torso,.451,.214,.526);
  rod(hammer,bark,vec(0,-.381,0),vec(0,1.39,0),.089,10);
  for(let i=0;i<7;i++)torus(hammer,i%2?gold:mitt,.088,.023,0,.13*i+.031,0).rotation.x=PI/2;
  for(const [x,r,l,m] of [[0,.346,1.056,coal],[-.51,.403,.224,gold],[.51,.403,.224,gold],[.67,.341,.131,ruby],[-.67,.341,.131,ruby]]){
    const block=disc(hammer,m,r,l,x,1.226,0,8);block.rotation.z=PI/2;
  }
  torus(hammer,core,.181,.051,0,1.24,.354,15);
  rod(hammer,hot,vec(-.044,1.158,.346),vec(.038,1.34,.346),.052);
  const aura = glow(hammer,0xff721d,2.02,2.02,0,1.32,.293,.48);
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const a=i/5*TAU;
      orb(hammer,gold,.041,.041,.061,s*.417,1.226+.266*cos(a),.31+.041*sin(a),6);
    }
    orb(hammer,core,.044,.134,.127,s*.741,1.226,0,9);
  }
  bake(hammer);bake(coat);bake(faceRig);
  const seal=group(hammer,0,1.235,.417);
  torus(seal,core,.247,.028,0,0,0,12);
  for(let j=0;j<4;j++)orb(seal,hot,.048,.048,.056,.242*cos(j*PI/2),.242*sin(j*PI/2),0,7);
  const charm=group(root);
  for(let j=0;j<3;j++){
    const a=TAU*j/3;
    const gem=mesh(charm,new T.OctahedronGeometry(.103),core,1.25*sin(a),.84,1.25*cos(a));
    gem.scale.y=1.47;glow(charm,0xff784d,.94,.94,gem.position.x,.84,gem.position.z,.68);
  }
  return {root,torso,boots,hands,hammer,faceRig,aura,seal,charm};
}
function friend(id){
  const root=group(),center=group(root),wings=[],m=[cream,gold,clay(0x8be4c8)][id];
  orb(center,m,.47,.413,.421,0,.012,0,16);
  face(center,.376,.016,.155,.066);
  for(const s of [-1,1]){
    const wing=group(root,s*.348,.074,-.07);
    orb(wing,cream,.328,.148,.184,s*.264,0,0);
    orb(wing,m,.221,.124,.167,s*.194,-.062,-.148);
    bake(wing);wings.push(wing);
    orb(center,ruby,.119,.182,.101,s*.236,.331,.042);
  }
  bake(center);return {root,wings};
}
function imp(id){
  const root=group(),body=group(root,0,.485,0),feet=[],tone=[clay(0x88af50),clay(0xf6c868),clay(0x756bb0),clay(0xf38965)][id%4];
  loft(body,tone,[[-.337,0],[-.287,.344,.246],[-.186,.415,.32],[.061,.446,.411],[.331,.371,.36],[.48,.174,.226],[.532,0]],13);
  face(body,.362,.096,.166,.081);
  for(const s of [-1,1]){
    const limb=orb(body,tone,.116,.13,.203,s*.399,-.048,.107,9);
    limb.rotation.x=.417;
    const foot=orb(root,coal,.131,.126,.184,s*.181,.123,.039,9);
    feet.push(foot);
  }
  switch(id%4){
    case 0:
      for(const s of [-1,1])orb(body,tone,.108,.328,.103,s*.18,.58,.082,9).rotation.z=-s*.418;
      orb(body,cream,.119,.082,.139,0,-.087,.374,8);break;
    case 1:
      loft(body,ruby,[[.284,.366,.312],[.358,.588,.536],[.491,.533,.51],[.72,.291,.271],[.774,0]],13);
      for(const s of [-1,1])orb(body,cream,.117,.086,.081,s*.22,.593,.318,8);
      break;
    case 2:
      for(const s of [-1,1])loft(body,cream,[[0,.16,.149],[.23,.113,.116,s*.076],[.47,0,0,s*.139]],9,s*.258,.321,0);
      for(const s of [-1,1])orb(body,tone,.346,.18,.111,s*.464,.025,-.142,8).rotation.z=s*.48;break;
    case 3:
      for(let j=0;j<3;j++)orb(body,j===1?gold:ruby,.086,.256,.14,(j-1)*.178,.47,.019,8).rotation.z=(1-j)*.33;
      orb(body,gold,.123,.057,.091,0,-.083,.388,8);break;
  }
  bake(body);
  const stain=shade(scene,.92,1.04,0,.024,0,.71);
  return {root,body,feet,stain,id,angle:id/20*TAU+.04*sin(id*3),dist:rng(7.5,9.81),scale:rng(.784,1.18)};
}

function woods(){
  world({top:'#10273b',horizon:'#132038',ground:'#0f0b22',light:'#7fbfef',ambient:'#6b85b1',sun:[-11,14,-11],
    shadow:13,map:1024,density:.034,fog:'#20172e',hemi:1.26,reflect:.4,power:1.76,glow:0,far:115,exposure:1.104});
  const ground=mat(0x414832,{roughness:.962,bumpMap:raw,bumpScale:.127});
  const field=mesh(scene,grid(55,55,(u,v)=>{
    const x=(u-.5)*68,z=(.5-v)*68;
    return [x,-.045+(sin(x*.94)+cos(z*2.7))*.197*smooth(7,15,hypot(x,z)),z];
  }),ground,0,0,0,false);
  const blade=grid(1,2,(u,v)=>[(u-.5)*.118*(1-v),v,v*v*.11]);
  grass=instances(arena,blade,mat(0x899f52,{side:T.DoubleSide}),2841,o=>{
    const a=rng(0,TAU),r=sqrt(rng(.009,1))*16;
    o.position.copy(polar(a,r,-.044));o.rotation.y=a+rng(-1,1);
    o.scale.set(1,rng(.12,.58)*(r<5?.464:1),1);
    return new T.Color().setScalar(rng(.57,1.28));
  },false);
  pebbles=instances(arena,new T.DodecahedronGeometry(1),mat(0x79696b,{flatShading:true}),624,o=>{
    const r=sqrt(rng(.028,1))*18;
    o.position.copy(polar(rng(0,TAU),r,-.06));o.rotation.set(rng(-1,1),rng(1,5),0);
    o.scale.setScalar(rng(.102,r>7?.48:.169));o.scale.y*=.71;
  },false);
  oldStones();
  for(let i=0;i<4;i++){
    const decoration=group(arena);
    for(let n=0;n<21;n++){
      const point=polar(n*2.39,rng(6.11,9.33)),model=group(decoration,point.x,0,point.z);
      model.scale.setScalar(rng(.52,1.34));
      if(!i){
        for(let j=0;j<3;j++){
          const x=(j-1)*.243;
          disc(model,cream,.076,.326,x,.144,x,7);
          orb(model,j?ruby:gold,.216,.147,.206,x,.352,x,8);
          orb(model,cream,.061,.043,.071,x+.044,.469,x+.061,6);
        }
      }else if(i===1){
        orb(model,clay(0x235773),1.16,.037,.77,0,.026,0,13);
        for(let j=0;j<4;j++){
          const h=rng(.431,1.412),x=j*.16,reed=group(model,x,0,-.335);
          reed.rotation.z=.061*j-.146;
          disc(reed,twig,.026,h,0,h*.5,0,5);
          orb(reed,gold,.051,.23,.054,0,h,0,6);
        }
      }else if(i===2){
        for(let j=0;j<8;j++){
          const a=j/8*TAU;
          orb(model,j%2?ruby:gold,.278,.439,.267,.324*sin(a),.391,.321*cos(a),10);
        }
        rod(model,twig,vec(0,.616,0),vec(.107,1.016,.031),.091);
        for(const s of [-1,1])orb(model,core,.096,.082,.091,s*.232,.474,.53,6);
      }else{
        loft(model,cream,[[-.08,.72],[.517,.653],[1.121,.192],[1.441,0]],7);
        loft(model,clay(0x78bddd),[[0,.542],[.81,.312],[1.94,0]],6,.29,0,.21);
      }
    }
    bake(decoration);locales.push(decoration);
  }
  const lamp=group(arena);
  for(let i=0;i<8;i++){
    const a=i/8*TAU+.39,r=rng(7.36,9.52),p=polar(a,r);
    const post=group(lamp,p.x,0,p.z);
    loft(post,bark,[[0,.153],[.85,.126],[1.16,.183],[1.38,.201]],7);
    disc(post,coal,.248,.232,0,1.28,0,9);
    disc(post,gold,.262,.074,0,1.384,0,8);
    const tongue=loft(post,hot,[[1.31,.148],[1.52,.245],[1.93,.137,.16,.101],[2.22,0,0,-.061]],8);
    orb(post,core,.136,.239,.149,0,1.57,.097,8);
    const halo=glow(post,0xff8826,2.77,3.01,0,1.6,.01,.77);
    const flame=new T.PointLight(0xff963e,5.81,4.41,1.79);flame.position.copy(p).setY(1.59);arena.add(flame);
    torches.push({halo,flame,tongue});
  }
  key=new T.SpotLight(0xffe6ab,251,21,.78,.72,1.52);key.position.set(-1.64,9.42,3.3);
  scene.add(key);scene.add(key.target);
  baseLight=new T.PointLight(0xffb66c,6.42,5.84,1.47);scene.add(baseLight);
  const bounce=new T.DirectionalLight(0xffe6b4,1.47);bounce.position.set(1,2.1,5.51);scene.add(bounce);
  kick=new T.PointLight(0xff6812,0,11,1.56);scene.add(kick);
  shadePool=shade(scene,2.73,2.3,0,.026,0,.71);
  stages.push(field);
}
function oldStones(){
  const ring=group(arena);
  for(let i=0;i<21;i++){
    const a=i/21*TAU+.081,p=polar(a,rng(8.65,13.43)),r=group(ring,p.x,0,p.z);
    r.rotation.y=a;
    if(i%3===0){
      const rock=mat(0x665e62);
      for(const s of [-1,1]){
        const post=loft(r,rock,[[-.5,.7,.586],[.37,.661,.624],[2.74,.51,.496],[3.1,.38,.3]],8,s*.958,0,0);
        post.rotation.z=s*.064;
        box(r,gold,1,.071,.96,s*.83,2.29,0);
      }
      const top=loft(r,rock,[[2.697,1.847,.71],[3.33,1.931,.648],[3.514,1.643,.541]],8);
      top.rotation.z=.074;
    }else{
      const o=group(r);o.scale.setScalar(rng(.664,1.43));
      loft(o,bark,[[-.45,.596],[.07,.407],[1.286,.243,.281,-.264],[2.021,.17,.23,.012],[3.39,.102,.113,-.41],[4.32,0,0,-.017]],8);
      for(const s of [-1,1]){
        const fork=vec(s*1.04,2.13+s*.58,.131);
        rod(o,bark,vec(-.214,1.31+s*.53,.04),fork,.171,7,.096);
        rod(o,bark,fork,vec(1.211*s,3.41+s*.75,-.126),.099,7,.019);
        rod(o,bark,fork,vec(2.07*s,2.761+s*.38,.221),.083,7,.018);
        rod(o,twig,vec(-.389,3.4,0),vec(s*.81,4.36,-.141),.059,6,.012);
      }
    }
  }
  bake(ring);
  treeRock=group(arena);
  for(let n=0;n<21;n++){
    const at=polar(n*2.399,rng(6.52,10.81));
    const a=group(treeRock,at.x,0,at.z);
    const seed=clay(0x693f8b);
    for(let i=0;i<3;i++){
      const c=loft(a,seed,[[-.061,.132],[.327,.216],[rng(.695,1.41),0]],5,(i-1)*.243,0,0);
      c.rotation.z=(1-i)*.51;
    }
  }
  bake(treeRock);
}
function fireworks(){
  circle=group();
  for(const [w,m,y] of [[.063,hot,.209],[.041,core,.311],[.045,core,.076]]){
    const t=torus(circle,m,1,w,0,y,0,64);t.rotation.x=PI/2;
  }
  const geo=grid(126,3,(u,v)=>{
    const a=u*TAU,r=1.062-.059*v;
    return [r*sin(a),.067+v*(.36+1.56*abs(cos(21*a+1.67*sin(a*7)))**9+1.13*abs(sin(29*a))**6),r*cos(a)];
  });
  const matFire=unlit(0xff8c10,{side:T.DoubleSide,transparent:true,opacity:.87,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
  fire=mesh(circle,geo,matFire,0,0,0,false);
  splash=motes(scene,653,0xff9827,.289,{add:true,opacity:.92});
  spark=sparks(0xffcc34,304);embers=motes(scene,242,0xffb453,.141,{add:true,opacity:.863});
  for(let i=0;i<20;i++){
    const coin=group();
    disc(coin,gold,.249,.109,0,0,0,13).rotation.x=PI/2;
    torus(coin,core,.196,.028,0,0,.065,13);
    box(coin,core,.067,.21,.057,0,0,.076);
    glow(coin,0xffad31,1.01,1.01,0,0,-.074,.44);bake(coin);tokens.push(coin);
  }
}
function useStage(){
  sceneIndex=region(g.wave);
  const [moss,lawn,light,,light2]=colorSets[sceneIndex];
  locales.forEach((g,i)=>g.visible=i===sceneIndex);
  stages[0].material.color.set(moss);grass.material.color.set(lawn);
  pebbles.material.color.set(sceneIndex===3?0x97becc:0x695a64);treeRock.visible=sceneIndex===1||sceneIndex===3;
  baseLight.color.set(light);key.color.set(light2);
  for(const {halo,flame} of torches){halo.material.color.set(light);flame.color.set(light)}
  scene.fog.color.set([0x0f1226,0x063145,0x311520,0x163251][sceneIndex]);
  arena.rotation.y=sceneIndex*.517;
}

const icons=[
  '<path d="M23 7h21v6h5v19H23z" fill="#ffc15a"/><path d="M19 11h7v21h-7zM41 11h9v23h-9zM32 30v24" stroke="#fff4cc" stroke-width="5"/>',
  '<path d="M32 4q2 15 13 22T45 51Q32 61 19 51 9 40 14 29l8-11 2 11Q33 17 32 4" fill="#f88547"/><path d="M33 25Q29 36 24 40a9 9 0 1018 0Z" fill="#ffef9f"/>',
  '<path d="M22 18L4 13q0 26 17 26h22q17 0 17-26L42 18" fill="#b9f1e7"/><path d="M13 18L18 6l12 12 17-12 5 12q14 37-21 38Q0 55 13 18" fill="#91dab5"/><path d="M21 27v7m20-7v7m-13 6q4 5 8 0" fill="none" stroke="#242137" stroke-width="4" stroke-linecap="round"/>'
];
const categories=['Waffe','Zauber','Freund'];
const keyName=()=>net.active?'andenken-team':'andenken';
const active=()=>!net.active||net.seat===g.wave%2;
function setup(){
  const h=$('#hud');
  h.innerHTML=`<div class="road">
    <div><small id="district"></small><b id="fight"></b></div>
    <div><small>Herz</small><b id="health"></b><span id="lifeBar"><i></i></span></div>
    <div><small>Gold</small><b id="bank"></b></div>
    <div><small>Stärke</small><b id="power"></b></div>
  </div>
  <div id="gift" hidden role="group" aria-labelledby="giftTitle">
    <div><small id="owned"></small><h2 id="giftTitle"></h2></div>
    <div id="choices"></div>
    <p id="relic"></p>
  </div>`;
  gift=$('#gift');
  for(let i=0;i<3;i++){
    const b=document.createElement('button');b.type='button';b.dataset.choice=i;
    b.innerHTML='<small>'+(i+1)+' · '+categories[i]+'</small><svg aria-hidden="true" viewBox="0 0 64 64">'+icons[i]+'</svg><strong></strong><span></span>';
    b.onclick=()=>order(i);cards.push(b);$('#choices').append(b);
  }
  woods();hero=champion();
  for(let i=0;i<20;i++)enemies.push(imp(i));
  for(let i=0;i<3;i++)friends.push(friend(i));
  fireworks();
}
function reset(){
  const m=load(keyName(),-1);
  g = newRun(validItem(m)?m:-1);kit=gear(g.bag);stamp='';latest=0;sceneIndex=-1;
  record=load('rekord',0);if(!Number.isSafeInteger(record)||record<0||record>1e6)record=0;
  spark.clear();
  if(state.phase==='playing'&&validItem(g.carry))flash('Dabei   ·   '+items[g.carry].name,2.1);
}
function pick(slot){
  if(select(g,slot)){
    kit=gear(g.bag);sound(364,828,.46,.23,'triangle');
    $('#playfield').focus({preventScroll:true});
    if(net.host)net.send(pack());
  }
}
function order(i){
  if(g.phase!==1||!active()||state.phase!=='playing'||net.hold||net.ended)return;
  if(net.guest)net.act([g.wave,i]);else pick(i);
}
function control(){
  if(g.phase!==1)return;
  for(let i=0;i<3;i++)if(tap('Digit'+(i+1),'Numpad'+(i+1)))order(i);
}
function retain(){
  const saved=store(keyName(),g.carry);
  if(g.wave-1>record)record=g.wave-1;
  return store('rekord',record)&&saved;
}
function attack(){
  impact(.774,.045);spark.emit(vec(0,.35,.529),2.16);
  sound(166,28,1.22,.92,'sine');sound(1857,81,.91,.98);
  sound(3586,268,.53,.631,'noise',.117);
}
function tick(){
  if(g.phase===1){control();return}
  const cue=step(g,kit);
  if(cue==='end'){
    const saved=retain(),item=validItem(g.carry)?items[g.carry].name:'Kein Gegenstand';
    finish(false,'Bis Kampf '+g.wave,(g.wave-1)+' Kämpfe gewonnen. '+g.coins+' Goldstücke gefunden. '+(saved?item+' bleibt beim nächsten Versuch dabei.':'Der Browser konnte das Andenken nicht speichern.'),'Dein Rekord liegt bei '+record+' gewonnenen Kämpfen.');
    return;
  }
  if(cue==='hit')attack();
  if(cue==='fall'){impact(.32);sound(272,38,1.54,.34,'triangle');return}
  if(cue==='bite'){sound(223,72,.19,.41,'sawtooth');impact(.187)}
  if(cue==='pet')sound(764,316,.315,.212,'sine');
  if(cue==='pick')sound(882,1227,.342,.143,'sine');
  if(g.phase===0){
    if(g.age>=contact&&g.age<=contact+32&&g.launch.every(i=>i===g.cycle))moment('feuerring',.08);
    if(g.age>=116&&g.age<=140&&g.age%5===1&&g.launch.includes(g.cycle))sound(1551+16*(g.age-116),1371,.186,.117,'sine');
    if(g.age%17===2)sound(387,54,.172,.181);
  }
}
function pack(){
  return [g.wave,g.life,g.coins,g.phase,g.age,g.cycle,g.carry,g.hurt,g.hit,...g.bag,...g.hp,...g.launch];
}
function valid(a){
  if(a.length!==58||!a.every(Number.isSafeInteger))return false;
  const [wave,lr,coins,mode,age,no,item,hurt,hit]=a;
  return wave>0&&wave<1000&&lr>=0&&lr<=100&&coins>=0&&coins<=20*wave&&[0,1,2].includes(mode)
    &&age>=0&&age<cycle&&no>=0&&no<=4000&&(item===-1||validItem(item))&&hurt>=0&&hit>=0
    &&a.slice(9,18).every(x=>x>=0&&x<=wave)&&a.slice(18,38).every(x=>x>=0&&x<1e6)
    &&a.slice(38).every(x=>x>=-1&&x<=no);
}
function apply(a){
  const before=g.wave,was=g.age,oldPhase=g.phase;
  [g.wave,g.life,g.coins,g.phase,g.age,g.cycle,g.carry,g.hurt,g.hit]=a;
  g.bag=a.slice(9,18);g.hp=a.slice(18,38);g.launch=a.slice(38);
  kit=gear(g.bag);
  if(g.wave!==before){sound(364,828,.46,.23,'triangle');$('#playfield').focus({preventScroll:true})}
  else if(was<contact&&g.age>=contact&&!g.phase)attack();
  else if(was<126&&g.age>=126)sound(1453,1663,.26,.139,'sine');
  if(g.phase===1&&oldPhase===0)sound(882,1227,.341,.17,'sine');
}
const duo={
  shared:true,about:'Ein Held, zwei Ratgeber. Platz zwei wählt die erste Beute. Danach wechselt ihr euch ab. Bei einer Niederlage bleibt der letzte Gegenstand im Teamspiel erhalten.',
  summary:a=>(a[0]-1)+' Kämpfe gewonnen. '+a[2]+' Goldstücke. '+(validItem(a[6])?items[a[6]].name+' bleibt fürs Team.':''),
  outcome:(_,a)=>'Bis Kampf '+a[0],
  badge:()=>g.phase!==1?'Gemeinsam unterwegs':active()?'Wähle die Beute':'Der andere Platz wählt',
  control,
  sync(){if(net.host&&(g.phase===1?state.frame%30===0:g.age%3===0))net.send(pack())},
  read:pack,acceptEnd:valid,final:(_,v)=>{apply(v);retain()},
  accept:v=>net.guest&&valid(v),receive:apply,
  action(v){if(net.host&&g.phase===1&&v.length===2&&v[0]===g.wave&&g.wave%2===1)pick(v[1])}
};

function punch(t,intro){
  const age=g.age,fall=g.phase===2?smooth(1,70,age):0,ready=g.phase===0&&!intro;
  const advance=ready?smooth(0,55,age):1;
  const heft=ready?smooth(39,70,age)*(1-smooth(88,123,age)):0;
  const sweep=ready?smooth(70,contact,age)*(1-smooth(96,128,age)):0;
  const bounce=heft*(1-sweep),stride=sin(t*16)*(1-advance);
  hero.root.position.set(-1.119*(1-advance),.042+.106*abs(stride)+.23*bounce,-2.62*(1-advance));
  hero.root.rotation.set(-1.08*fall,.351*(1-advance)-.47*sweep+.22,.121*stride-.18*bounce-1.11*fall,'YXZ');
  hero.torso.position.y=.681+.045*sin(t*3.1)-sweep*.183;
  hero.torso.rotation.x=.114+.351*sweep-.266*bounce+.06*cos(t*3.1);
  hero.faceRig.rotation.y=.183*sin(t*3.14)-.261*sweep;
  hero.faceRig.rotation.x=.06-.396*bounce-.117*cos(t*3.91);
  for(const [i,o] of hero.boots.entries())o.rotation.x=(i?1:-1)*stride*.74;
  for(const [i,o] of hero.hands.entries())o.rotation.x=i?-.44*bounce+.04*sweep:stride*.43-.73*heft;
  hero.hammer.rotation.set(-.42-.62*bounce+2.041*sweep,-.139+.267*sweep,-.766+.681*heft,'YXZ');
  hero.hammer.position.y=.242+.218*bounce;
  hero.seal.visible=!!(g.bag[0]+g.bag[1]+g.bag[2]);
  hero.seal.rotation.z=.57*t;
  hero.charm.visible=!!(g.bag[3]+g.bag[4]+g.bag[5]);
  hero.charm.rotation.y=t*1.72;
  hero.charm.position.y=sin(t*3)*.153;
  hero.aura.material.opacity=.29+heft*.63;
  shadePool.position.copy(hero.root.position).setY(.012);
  baseLight.position.copy(hero.root.position).add(vec(-.4,2.4,.74));
  key.target.position.copy(hero.root.position);key.position.copy(key.target.position).add(vec(-1.64,9.42,3.3));
  for(let i=0;i<friends.length;i++){
    const f=friends[i];f.root.visible=g.bag[6+i]>0;if(!f.root.visible)continue;
    const dive=ready?smooth(36,51,age)*(1-smooth(56,74,age)):0;
    f.root.position.copy(hero.root.position).add(polar(-1.63-i*.74+t*.216,2.24+dive*2.35,1.683+.421*sin(t*4+i)-dive*.66));
    f.root.rotation.z=.174*sin(t*3.76);
    for(const [j,l] of f.wings.entries())l.rotation.z=(j?1:-1)*.6*sin(t*16.43);
  }
}
function swarm(t,intro){
  let flying=0;
  for(const p of enemies){
    const {id,root,body,stain,feet}=p,coin=tokens[id];
    const alive=g.hp[id]>0,recent=g.launch[id]===g.cycle;
    const stage=intro?23:g.phase===2?65:g.age;
    const period=clamp((stage-contact)/52),airborne=stage>=contact&&stage<contact+49;
    const a=p.angle+g.wave*.09+g.cycle*.32;
    const approach=smooth(2+id%9,60+id%7,stage);
    const reach=2.21+.484*(id%3);
    const r=mix(p.dist,reach,approach)+period*(alive?p.dist-reach:5.76);
    const step=t*(6+id%4*1.76)+id*2.6;
    const rise=4*period*(1-period)*(2.06+id%4*.563);
    const stride=abs(sin(step))*(id%4===0?.34:.105);
    const hover=id%4===2?.487+.185*sin(step):0;
    const position=polar(a,r,rise+stride+hover);
    root.visible=alive||recent&&period<.911;
    stain.visible=root.visible;
    if(root.visible){
      if(airborne&&recent)flying++;
      root.position.copy(position);root.position.z-=1.36*(1-approach);
      root.rotation.set(period*TAU*(id%2?1:-1),PI+a+.216*sin(step*.5),.182*sin(step)+period*TAU*(id%3?1:-1),'YXZ');
      body.rotation.y=sin(step)*.163;
      for(let j=0;j<2;j++)feet[j].position.z=.081+sin(step)*(j?1:-1)*.154;
      root.scale.setScalar(p.scale*(alive?1:1-smooth(.53,.931,period)));
      stain.position.copy(root.position).setY(.009);stain.material.opacity=.53-.084*rise;
    }
    coin.visible=recent&&stage>=contact+24&&stage<collect;
    if(coin.visible){
      const f=clamp((stage-contact-24)/36),home=smooth(.41+.024*(id%8),1,f);
      coin.position.copy(polar(a,(5.46+id%4*.44)*(1-home),.289+abs(sin(f*9.41))*1.36*(1-f)+home*.714));
      coin.rotation.set(-.83+.18*cos(t*4.64+id),.72*sin(t*9.58+id),.29);
      coin.scale.setScalar(1-.91*home);
    }
  }
  $('#fight').dataset.flug=String(flying);
}
function blaze(t,dt){
  const x=g.age-contact,burst=!g.phase&&x>=0&&x<39;
  const f=clamp(x/39);
  circle.visible=splash.obj.visible=burst;
  kick.position.set(.13,1.84,.883);
  kick.intensity=burst?max(0,124*(1-f)**2):0;
  if(burst){
    const size=.896+5.34*(1-(1-f)**2);
    circle.position.z=.631;circle.scale.set(size,1.135*(1-f)+.011,size);circle.rotation.y=.66*f;
    fire.material.opacity=.85*(1-f);
    splash.update((p,i)=>{
      const a=i*2.399+f*.23,r=size+.63*sin(i)*f;
      const y=abs(sin(i*3.246))**5*(.271+f*6.92)*(1-f);
      p.setXYZ(i,r*sin(a),.141+1.3*y,r*cos(a)+.634);
    });
  }
  spark.tick(dt);
  embers.update((p,i)=>{
    const a=i*2.409,r=3.56+sin(i*1.71)*3.1;
    p.setXYZ(i,r*cos(a)+.46*sin(i+t),(.013+i*.432+t*.38)%4.4,r*sin(a)+.486*cos(t+i));
  });
  for(const [i,l] of torches.entries()){
    const k=sin(i*4.631+12.42*t)+.64*cos(t*6.17+i);
    l.flame.intensity=6.7+1.19*k;l.tongue.scale.y=1+.069*k;l.halo.material.opacity=.71+.121*k;
  }
}
function panel(){
  const title=g.wave+' · '+g.phase+' · '+g.carry;
  if(stamp===title)return;
  stamp=title;
  setText('#district',names[region(g.wave)]);
  setText('#fight','Kampf '+g.wave);
  $('#fight').dataset.round=g.wave;
  $('#fight').dataset.carry=g.carry;
  gift.hidden=g.phase!==1;
  if(!gift.hidden){
    setText('#giftTitle',active()?'Was geht mit?':'Die andere Person wählt');
    setText('#owned','Kampf '+g.wave+' gewonnen   ·   +20 Gold   ·   '+g.life+' Leben');
    setText('#relic',validItem(g.carry)?items[g.carry].name+' ist dabei. Die neue Wahl wird dein Andenken.':'Deine letzte Wahl bleibt nach der Niederlage erhalten.');
    for(const [i,id] of choices(g.wave).entries()){
      const card=cards[i];card.disabled=!active();
      setText(card.querySelector('strong'),items[id].name);
      setText(card.querySelector('span'),items[id].info);
    }
  }
}
function draw(dt,t){
  if(g.phase!==1)latest=t;
  const intro=state.phase==='intro';
  if(sceneIndex!==region(g.wave))useStage();
  punch(latest,intro);swarm(latest,intro);blaze(latest,dt);
  const narrow=camera.aspect<.94;
  const arc=g.phase?0:smooth(61,89,g.age)*(1-smooth(114,141,g.age));
  const eye=vec(1.76,7.23+arc*4.68,9.11+arc*.731);
  if(narrow)eye.multiplyScalar(min(1.48,.96/camera.aspect));
  const target=hero.root.position.clone().add(vec(0,.621,.127));
  if(intro){
    eye.set(2.51,3.94,5.05);target.y+=narrow?.78:.4;if(!narrow)target.x-=2.33;
  }else if(g.phase===2)eye.lerp(vec(.739,6.42,5.24),smooth(0,65,g.age));
  view(eye,target,48.76+arc*8.46+(narrow?13.5:0),dt,6.74,-.023*sin(t*1.32));
  panel();
  setText('#health',g.life);setText('#bank',g.coins);setText('#power',kit.power);
  $('#lifeBar i').style.transform='scaleX('+g.life/100+')';
  ambience(298,.113,54,.021);
}
function overlay(c,w,h){
  if(state.phase!=='playing'||g.phase!==0)return;
  const age=g.age-contact;
  c.save();
  c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#271826';c.textAlign='center';
  function text(v,n,size,color){
    const p=project(v);
    if(!p.visible||p.y<59||p.x<14||p.x>w-14)return;
    c.font='900 '+round(size*clamp(h/690,.719,1.156))+'px system-ui';c.fillStyle=color;
    c.strokeText(n,p.x,p.y);c.fillText(n,p.x,p.y);
  }
  if(age>=0&&age<=31){
    for(const p of enemies){
      if(p.id%3!==0||!p.root.visible)continue;
      const pos=p.root.position.clone().add(vec(0,1.163+age*.041,0));
      if(abs(project(pos).x-w*.5)<w*.069&&pos.z>0)continue;
      text(pos,g.hit,29,'#ffe59c');
    }
  }
  if(g.age>=67&&age<0)text(vec(-.51,2.51-.046*age,.46),'−'+g.hurt,31,'#ff815e');
  if(age>=39&&g.launch.includes(g.cycle))text(vec(-.48,2.51+.038*(age-39),0),'+'+g.launch.filter(k=>k===g.cycle).length,35,'#ffd957');
  c.restore();
}
run({id:'hammerlicht',duo,title:'Hammer\nlicht',over:'Die Nachtwache',start:'Auf ins Feld',stick:false,
  text:'Der kleine Held kämpft allein. Nach jedem Sieg wählst du eine Waffe, einen Zauber oder einen Freund.',
  aside:'Alle fünf Kämpfe wechselt der Ort. Das letzte Fundstück begleitet dich beim nächsten Versuch.',
  controls:[['1','Waffe'],['2','Zauber'],['3','Freund'],['Klick','Karte auswählen']],phone:'Der Held kämpft selbst. Tippe nach jedem Sieg auf eine der drei Karten.',
  setup,reset,tick,draw,overlay});
