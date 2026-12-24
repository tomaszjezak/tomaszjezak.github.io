import puppeteer from 'puppeteer-core'; import { writeFileSync } from 'node:fs';
const [chrome,U,out]=process.argv.slice(2);const b=await puppeteer.launch({executablePath:chrome,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],protocolTimeout:600000});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)), S='document.querySelector(".journey").sim';
const go=(p,sec)=>p.evaluate(([s,sec])=>eval(s).play(sec),[S,sec]);
const shot=async(p,n,o={})=>writeFileSync(`${out}/k-${n}.png`,await p.screenshot(o));
const open=async(path,w,h,o={})=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERROR',path,e.message));p.on('response',r=>{if(r.status()>=400)console.log('HTTP',r.status(),r.url())});await p.setViewport({width:w,height:h,deviceScaleFactor:o.scale??1,isMobile:!!o.mobile,hasTouch:!!o.mobile});if(o.media)await p.emulateMediaFeatures(o.media);await p.goto(U+path,{waitUntil:'load'});if(o.live){await p.waitForFunction(()=>document.querySelector('.journey').sim,{timeout:90000});await p.addStyleTag({content:'html{scroll-behavior:auto!important}'})}return p};
try{
 let p=await open('/',1440,900,{live:true});await go(p,5.0);await shot(p,'open');await p.evaluate(()=>document.getElementById('boston').scrollIntoView({behavior:'instant'}));await p.evaluate(()=>scrollBy({top:innerHeight*.5,behavior:'instant'}));await go(p,12.5);await shot(p,'boston');
 // a click on the road ahead, then on a loose thing
 await p.evaluate(()=>document.getElementById('la-jolla').scrollIntoView({behavior:'instant'}));await p.evaluate(()=>scrollBy({top:innerHeight*.5,behavior:'instant'}));await go(p,10);
 const at=()=>p.evaluate(s=>{const S=eval(s),q=S.sim.data.xpos;return{s:+S.pilot.s.toFixed(1),speed:+S.pilot.speed.toFixed(2),things:[...Array(S.sim.model.nbody-S.sim.firstProp)].map((_,i)=>[0,1].map(k=>q[(S.sim.firstProp+i)*3+k]))}},S);
 const a=await at();
 const target=await p.evaluate(s=>{const S=eval(s),c=document.querySelector('.stage canvas').getBoundingClientRect();for(let y=c.bottom-40;y>200;y-=8)for(let x=c.right-20;x>c.left+560;x-=8){if(document.elementFromPoint(x,y)?.tagName!=='CANVAS')continue;const h=S.view.pick(x,y);if(h.prop!==undefined)return[x,y,h.prop]}},S);console.log('loose thing at',target);
 if(target){await p.mouse.click(target[0],target[1]);await go(p,5);const c=await at();console.log('pushed by',Math.hypot(...[0,1].map(k=>c.things[target[2]][k]-a.things[target[2]][k])).toFixed(2),'m; robot',a.s,'->',c.s);await shot(p,'push')}
 await p.keyboard.press('Tab');for(let i=0;i<9;i++){await p.keyboard.press('Tab')}console.log('focus after 10 tabs:',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,90)));
 await p.evaluate(()=>document.querySelector('#about').scrollIntoView({behavior:'instant'}));await sleep(600);await shot(p,'about');await p.close();
 p=await open('/',1440,900,{live:true});await p.evaluate(()=>document.documentElement.dataset.theme='dark');await go(p,6.0);await shot(p,'dark');await p.close();
 p=await open('/',390,844,{live:true,mobile:true,scale:2});await go(p,4.0);await shot(p,'phone-open');
 const btn=await p.$('[data-drive="1"]');const bb=await btn?.boundingBox();if(bb&&bb.width){const s0=await p.evaluate(s=>eval(s).pilot.s,S);await p.touchscreen.touchStart(bb.x+bb.width/2,bb.y+bb.height/2);await sleep(1500);await p.touchscreen.touchEnd();console.log('touch drive',s0.toFixed(1),'->',await p.evaluate(s=>eval(s).pilot.s.toFixed(1),S));}else console.log('no touch button',bb);
 await p.evaluate(()=>{document.getElementById('boston').scrollIntoView({behavior:'instant'});scrollBy({top:innerHeight*.35,behavior:'instant'})});await go(p,11.0);await shot(p,'phone-boston');await p.close();
 const calm=[{name:'prefers-reduced-motion',value:'reduce'}];
 p=await open('/',1440,900,{media:calm});await sleep(800);await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});await shot(p,'calm',{fullPage:true});console.log('calm loads simulation:',await p.evaluate(()=>performance.getEntriesByType('resource').some(r=>/wasm|sim\.js/.test(r.name))));await p.close();
 p=await open('/',390,844,{media:calm,mobile:true,scale:1});await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});await shot(p,'calm-phone',{fullPage:true});await p.close();
 p=await open('/projects/',1440,900);await sleep(500);await shot(p,'projects',{fullPage:true});const link=await p.evaluate(()=>[...document.querySelectorAll('main a')].map(a=>a.pathname).find(h=>/^\/projects\/./.test(h)));await p.close();console.log('project',link);
 if(link){p=await open(link,1440,900);await sleep(500);await shot(p,'project',{fullPage:true});await p.close()}
 p=await open('/projects/',390,844,{mobile:true,scale:1});await sleep(400);console.log('phone width',await p.evaluate(()=>document.documentElement.scrollWidth));await p.close();
}finally{await b.close()}
