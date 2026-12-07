// Deterministic frame capture: fake clock for JS timers, Web Animations seeked per frame.
const { chromium } = require('playwright-core');
const fs = require('fs'), path = require('path');
const exe = process.env.HOME+'/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const FPS = 30, DSF = +(process.env.DSF||2), ONLY = process.env.ONLY; // ONLY="3,10,25" -> stills
const outDir = path.join(__dirname, ONLY ? 'stills' : 'frames');
if(!process.env.PROBE){fs.rmSync(outDir,{recursive:true,force:true}); fs.mkdirSync(outDir);}
(async()=>{
  const b = await chromium.launch({executablePath: exe});
  const ctx = await b.newContext({viewport:{width:1440,height:900}, deviceScaleFactor:DSF});
  await ctx.route('http://demo.local/**', r=>{
    const f = path.join(__dirname, new URL(r.request().url()).pathname);
    if (f.endsWith('/page.html')) {
      // Put the embedded landing page on the parent's fake clock, so its timers
      // (e.g. the hero dashboard's tab cycle) follow video time, not wall time.
      const shim = '<script>(function(P){if(!P||P===window)return;' +
        '["setTimeout","clearTimeout","setInterval","clearInterval","requestAnimationFrame","cancelAnimationFrame"].forEach(function(k){window[k]=P[k].bind(P)});' +
        'window.Date=P.Date;var pn=P.performance.now.bind(P.performance);performance.now=pn;})(window.parent)</script>';
      return r.fulfill({body: shim + fs.readFileSync(f,'utf8').replace('const ctrl = new ACPController(host, props)','const ctrl = window.__acp = new ACPController(host, props)'), contentType:'text/html'});
    }
    r.fulfill({path:f, contentType: f.endsWith('.html')?'text/html':undefined});
  });
  const p = await ctx.newPage();
  p.on('pageerror', e=>console.log('PAGEERR', e.message));
  await p.clock.install({time: new Date('2026-10-09T10:00:00')});
  await p.goto('http://demo.local/demo.html');
  // install() lets fake time keep flowing with wall time; pause it so only
  // runFor() advances time and slow 2x screenshots can't speed up animations.
  await p.clock.pauseAt(await p.evaluate(()=>Date.now()+50));
  await p.clock.runFor(2500); await p.waitForTimeout(1500); await p.clock.runFor(500);
  const PRE=+(process.env.PREROLL||0); if(PRE) await p.clock.runFor(PRE);
  const dur = await p.evaluate(()=>window.__DURATION__);
  console.log('duration', dur.toFixed(2), 's', JSON.stringify(await p.evaluate(()=>window.__MARKS__)));
  await p.evaluate(()=>{
    window.__born = new WeakMap();
    window.__seek = (T)=>{
      const docs=[document]; const f=document.getElementById('page'); if(f&&f.contentDocument) docs.push(f.contentDocument);
      for(const d of docs) for(const a of d.getAnimations()){
        if(!__born.has(a)) __born.set(a, T);
        a.pause(); a.currentTime = Math.max(0,(T-__born.get(a))*1000);
      }
    };
  });
  if (process.env.PANELS){ // screenshot the hero dashboard once per second of demo time
    fs.rmSync(path.join(__dirname,'stills'),{recursive:true,force:true}); fs.mkdirSync(path.join(__dirname,'stills'));
    for(let i=0;i<Math.ceil(40*FPS);i++){
      await p.clock.runFor(1000/FPS); await p.evaluate(t=>{window.__render(t);window.__seek(t)}, i/FPS);
      if(i%30===0){ await p.evaluate(()=>window.__render(23));
        await p.screenshot({path:path.join(__dirname,'stills',`t${i/FPS}.jpg`),clip:{x:0,y:500,width:1440,height:400},type:'jpeg',quality:60});
        await p.evaluate(t=>window.__render(t), i/FPS); }
    }
    await b.close(); return;
  }
  if (process.env.PROBE){ // print the hero panel's active tab + amount of visible content per second
    const out=[];
    for(let i=0;i<Math.ceil(28*FPS);i++){
      await p.clock.runFor(1000/FPS); await p.evaluate(t=>{window.__render(t);window.__seek(t)}, i/FPS);
      if(i%15===0) out.push((i/FPS).toFixed(1)+':'+await p.evaluate(()=>{const d=document.getElementById('page').contentDocument;const el=d.querySelector('.lh .hlp-fit__inner');
        const n=[...el.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&e.getBoundingClientRect().width>0).length;
        const tab=[...el.querySelectorAll('[data-acp="tabbar"] *')].find(e=>/Replay|Experiments|Analytics|Trees|AI/.test(e.textContent)&&getComputedStyle(e).color.includes('120, 86'));return n+(tab?' '+tab.textContent.trim().slice(0,10):'')}));
    }
    console.log(out.join(' | ')); await b.close(); return;
  }
  const frames = ONLY ? ONLY.split(',').map(s=>Math.round(+s*FPS)) : [...Array(Math.ceil(dur*FPS)).keys()];
  let last = 0;
  for (const i of frames){
    const T = i/FPS;
    if (ONLY){ // advance through intermediate frames so stateful bits (scroll smoothing) settle
      for(let j=last;j<i;j++){ await p.evaluate(t=>window.__render(t), j/FPS); await p.clock.runFor(1000/FPS); }
      last=i;
    } else { await p.clock.runFor(1000/FPS); }
    // Freeze the hero dashboard on its current tab (same as hovering its tab bar),
    // so a fully built tab stays on screen for the whole hero shot and scroll.
    if (process.env.HOLD && !global.__held && T >= +process.env.HOLD) {
      global.__held = await p.evaluate(()=>{const c=document.getElementById('page').contentWindow.__acp;if(!c)return false;c.onBarEnter();return c.state.activeTab;});
      console.log('held on', global.__held, 'at', T.toFixed(2));
    }
    await p.evaluate(t=>{window.__render(t);window.__seek(t)}, T);
    await p.screenshot({path: path.join(outDir, ONLY?`t${T.toFixed(1)}.jpg`:`f${String(i).padStart(5,'0')}.jpg`), type:'jpeg', quality:ONLY?70:93});
    if(!ONLY && i%60===0) process.stdout.write(`${i} `);
    if(process.env.TABLOG && i%30===0) console.log(i, await p.evaluate(()=>{const w=document.getElementById('page').contentWindow;const c=w.__acp;return c?JSON.stringify({tab:c.state.activeTab,paused:c.state.paused,hover:c.state.barHover}):'none'}));
  }
  console.log('\ndone', frames.length, 'frames');
  await b.close();
})();
