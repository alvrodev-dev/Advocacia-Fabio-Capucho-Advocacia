import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge'})
const root='http://127.0.0.1:5175/',errors=[]
try{
const p=await browser.newPage()
p.setDefaultTimeout(3500)
p.on('pageerror',e=>errors.push(e.message)).on('console',e=>{if(e.type()==='error')errors.push(e.text())}).on('request',r=>{if(!r.url().startsWith(root)||r.method()!=='GET')errors.push(r.url())})
async function ready(){await p.evaluate(async()=>{await Promise.all([...document.images].map(el=>{el.loading='eager';return el.decode()}));await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await Promise.allSettled(document.getAnimations().map(a=>a.finished))})}
async function check(){assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('body,section,button,h1,h2,h3,summary,header,article,footer')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth).map(e=>e.outerHTML.slice(0,45))),[])}
const shot=(id,el=p,opt={})=>el.screenshot({path:'screenshots/'+id+'.png',animations:'disabled',...opt})
for(let [width,height] of [[1920,1080],[1366,768],[1024,768],[768,1024],[430,932],[390,844],[360,800]]){
await p.setViewportSize({width,height})
await p.emulateMedia({reducedMotion:[1920,390].includes(width)?'no-preference':'reduce'});await p.goto(root)
await p.addStyleTag({content:'html{scroll-behavior:auto!important}'})
await ready();await check()
assert(await p.evaluate(()=>[...document.querySelectorAll('i')].every(i=>i.querySelector('svg'))&&[...document.querySelectorAll('a[href^="#"]')].every(a=>document.querySelector(a.hash))))
if(width===1920||width===390){
await shot(width===1920?'01-home-desktop':'02-home-mobile')
for(let [id,file] of Object.entries({escritorio:'03-institucional',atuacao:'04-areas-atuacao',atendimento:'05-atendimento',publicacoes:'06-publicacoes',contato:'07-contato'})){
await p.evaluate(id=>document.getElementById(id).scrollIntoView(),id);if(width===390&&id==='atuacao')await p.locator('#compact summary').first().click();await p.waitForTimeout(650);await ready()
if(width===1920)await shot(file,p.locator('#'+id))
else if(['atuacao','contato'].includes(id))await shot('mobile-'+id)
}
await p.evaluate(()=>{document.querySelectorAll('details').forEach(e=>e.open=false);scrollTo(0,0)});await ready()
if(width===1920)await shot('08-site-completo',p,{fullPage:true})
}
await p.emulateMedia({reducedMotion:'reduce'});if(width<=1050){await p.click('#menu');assert(await p.isVisible('#links'));await p.keyboard.press('Escape');assert(!await p.isVisible('#links'));await p.click('#menu')}
await p.click('#links a[href="#atuacao"]')
assert.equal(new URL(p.url()).hash,'#atuacao')
if(width>850)for(let [i,btn] of (await p.locator('#choices button').all()).entries()){await btn.click();await ready();assert.equal(await p.getAttribute('#display img','src'),'assets/images/'+(2+i)+'.webp')}
assert.equal(await p.locator('[data-failed]').count(),0)
for(let s of await p.locator('summary:visible').all()){await s.focus();await p.keyboard.press('Enter');assert(await s.evaluate(e=>e.parentNode.open));await check();await p.keyboard.press('Enter')}
await p.click('#chat');assert(await p.isVisible('dialog'));await p.keyboard.press('Escape')
await p.click('form button');assert(await p.isVisible('form:invalid'))
for(let [i,v] of ['Teste','00000000000','teste@example.invalid','Teste'].entries())await p.locator('input,textarea').nth(i).fill(v)
await p.click('form button');assert.match(await p.textContent('output'),/Nenhum dado/)
assert(await p.evaluate(()=>!localStorage.length&&!sessionStorage.length))
for(let path of ['privacidade','artigos/consulta','artigos/imoveis','artigos/contratos']){await p.goto(root+path+'.html');await ready();await check()}
console.log(width,height,'OK')
}
await p.emulateMedia({reducedMotion:'reduce'});await p.goto(root);assert.equal(await p.evaluate(()=>document.getAnimations().length),0)
assert.deepEqual(errors,[])
}finally{await browser.close()}


