// Aufruf mit Playwright und installiertem Google Chrome. Optional als Argument einen Bilderordner angeben.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const output=process.argv[2],id=process.argv[3]||'Probe';
const url=pathToFileURL(path.resolve(__dirname,'index.html')).href;
const viewport={width:1152,height:648};
async function test(){
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const p=await browser.newPage({viewport});
    const errors=[],shots=[];
    p.on('pageerror',e=>{errors.push(e.message);console.error(String(e))});
    p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text().slice(0,800))}});
    // Nur der Animationstakt wird vorgegeben. Die Anwendung läuft mit ihren eigenen Regeln.
    await p.addInitScript(()=>{
      let queue=new Map(),num=0,t=1100;
      window.requestAnimationFrame=cb=>{queue.set(++num,cb);return num};
      window.cancelAnimationFrame=key=>queue.delete(key);
      window.stepFrames=n=>{
        while(n-->0){
          t+=1000/60;
          const jobs=queue;queue=new Map();
          for(const cb of jobs.values())cb(t);
        }
      };
    });
    await p.goto(url,{waitUntil:'load',timeout:45000});
    assert.deepEqual(errors,[]);
    const inspect=()=>p.evaluate(()=>{
      const e=document.getElementById('playfield');
      return {phase:document.body.dataset.state,frame:Number(e.dataset.frame||0),moment:e.dataset.moment||'',hud:document.getElementById('hud').innerText.replaceAll(/\n+/g,' '),msg:document.querySelector('#flash:not([hidden])')?.textContent||'',title:document.querySelector('h1').innerText};
    });
    const advance=async n=>{
      for(let left=n;left>0;left-=120)await p.evaluate(k=>window.stepFrames(k),Math.min(120,left));
      assert.deepEqual(errors,[]);
    };
    const held=new Set();
    async function keys(...next){
      for(const k of [...held])if(!next.includes(k)){await p.keyboard.up(k);held.delete(k)}
      for(const k of next)if(!held.has(k)){await p.keyboard.down(k);held.add(k)}
    }
    const play=async(n,...list)=>{await keys(...list);await advance(n)};
    const click=async selector=>{
      const b=await p.locator(selector).first().boundingBox();assert.ok(b,selector);
      await p.mouse.click(b.x+b.width/2,b.y+b.height/2);
    };
    async function shot(tag=''){
      const point=await inspect();shots.push(point);
      console.log(shots.length,point.frame,point.phase,point.moment,point.hud.slice(0,110),point.msg);
      if(output){
        fs.mkdirSync(path.join(output,id),{recursive:true});
        await p.screenshot({path:path.join(output,id,String(shots.length).padStart(2,'0')+'.jpg'),quality:90});
      }
      if(tag)assert.equal(point.moment,tag);
      return point;
    }
    await advance(2);assert.equal((await shot()).phase,'intro');
    await click('#panels .primary');await advance(1);
    assert.equal((await inspect()).phase,'playing');
    await p.keyboard.press('p');await advance(2);assert.equal((await inspect()).phase,'paused');
    await p.keyboard.press('Escape');
    await route({p,play,advance,keys,shot,inspect,click});
    assert.equal(shots.length,12);
    assert.equal(shots.at(-1).phase,'ending');
    assert.ok(shots.filter(s=>s.moment).length>=2);
    assert.deepEqual(errors,[]);
    if(output)fs.writeFileSync(path.join(output,id,'fahrt.json'),JSON.stringify(shots,null,2)+'\n');
    await keys();await click('#panels .primary');await advance(2);
    const fresh=await inspect();assert.equal(fresh.phase,'playing');assert.equal(fresh.frame,2);
    if(typeof stress==='function')await stress({p,play,advance,keys,inspect,click});
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
}
test().catch(error=>{console.error(error);process.exitCode=1});

async function route({p,play,advance,shot,inspect,click}){
  await play(33);await shot();
  await advance(38);await shot();
  await advance(16);await shot('feuerring');
  assert.equal(await p.locator('#fight').getAttribute('data-flug'),'20');
  await advance(16);await shot('feuerring');
  await advance(25);await shot();
  await advance(26);await shot();
  assert.equal(await p.locator('#choices button:visible').count(),3);
  assert.equal(await p.locator('#bank').textContent(),'20');
  for(let n=1;n<32&&(await inspect()).phase==='playing';n++){
    assert.ok(await p.locator('#gift').isVisible());
    await click('[data-choice="0"]');await advance(45);
    if([2,5,8,10].includes(n))await shot();
    for(let i=0;i<80&&!(await p.locator('#gift').isVisible())&&(await inspect()).phase==='playing';i++)await advance(48);
  }
  assert.match((await shot()).title,/Kampf 11/i);
}
async function stress({p,advance,play,inspect}){
  assert.equal(await p.locator('#power').textContent(),'34');
  await advance(151);await play(1,'3');await play(153);
  assert.equal(await p.locator('#fight').getAttribute('data-round'),'2');
  await play(1,'2');await play(196);
  assert.equal(await p.locator('#fight').getAttribute('data-round'),'3');
  for(let n=3;n<16;n++){
    assert.ok(await p.locator('#gift').isVisible());
    await play(1,String(1+(n+4)%3));
    for(let f=0;f<27&&!await p.locator('#gift').isVisible();f++)await play(112);
  }
  assert.equal(await p.locator('#fight').getAttribute('data-round'),'16');
  assert.match((await inspect()).hud,/Frostwiese/i);
}
