import {dados as d,DEMO_MODE} from '../../config.js'
import icons from './icons.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],num=i=>String(i+1).padStart(2,'0')
const local=[d.rua,d.bairro+' – '+d.cidade,'CEP '+d.cep]
all('address').forEach(a=>a.innerText=local.join('\n'))
all('[data-k]').forEach(el=>el.textContent=d[el.dataset.k])
all('nav').forEach(n=>n.innerHTML=Object.entries(d.menu).map(([id,t])=>`<a href="#${id}">${t}</a>`).join(''))
$('#demo').hidden=!DEMO_MODE
if(d.foto)$('#profile').innerHTML=`<img src="${d.foto}" alt="${d.profissional}">`
$('#profile').append([d.oab,d.formacao,d.historia,d.experiencia].filter(Boolean).join(' · '))
function accordion(id,items){
 $('#'+id).innerHTML=items.map(([t,p],i)=>`<details name="${id}"><summary>${id==='compact'?'<b>'+num(i)+'</b>':''}<span>${t}</span><i data-i="plus"></i></summary><p>${p.replace('{endereco}',local.join(', ')).replace('{horario}',d.horario)}</p>${id==='compact'?'<img loading="lazy" src="assets/images/'+(i+2)+'.webp" alt="">':''}</details>`).join('')
}
accordion('compact',d.areas);accordion('questions',d.faq)
$('#choices').innerHTML=d.areas.map(([t],i)=>`<button aria-controls="display"><b>${num(i)}</b>${t}<i data-i="arrow-up-right"></i></button>`).join('')
const choices=all('#choices button')
function select(i){
 choices.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
 $('#display').innerHTML=`<img alt="" loading="lazy" src="assets/images/${i+2}.webp"><p>${d.areas[i][1]}</p>`
}
choices.forEach((btn,i)=>btn.onclick=()=>select(i));select(0)
$('ol').innerHTML=d.etapas.map(([t,p],i)=>`<li><b>${num(i)}</b><div><h3>${t}</h3><p>${p}</p></div></li>`).join('')
$('.stories').innerHTML=d.artigos.map(([slug,k,t],i)=>`<article><a href="artigos/${slug}.html"><div><img loading="lazy" alt="" src="assets/images/${6+i}.webp"></div><small>${k} <i data-i="arrow-up-right"></i></small><h3>${t}</h3></a></article>`).join('')
all('i').forEach(i=>{i.setAttribute('aria-hidden','true');i.innerHTML=icons[i.dataset.i]})
const menu=$('#menu'),nav=$('#links')
function toggle(open){
 document.body.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open);menu.firstChild.innerHTML=icons[open?'x':'menu']
 $('main').inert=open;$('footer').inert=open
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
$('header').onclick=e=>{if(e.target.closest('a'))toggle(false)}
document.onkeydown=e=>{if(e.key==='Escape'&&document.body.classList.contains('open')){toggle(false);menu.focus()}}
matchMedia('(max-width:1050px)').onchange=()=>toggle(false)
const stops=all('#links a')
function update(){
 document.body.classList.toggle('scrolled',scrollY>35)
 const current=stops.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.3).at(-1)
 for(const a of stops)if(current===a)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 $('#progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'
 const list=$('ol'),box=list.getBoundingClientRect()
 list.style.setProperty('--read',Math.min(1,Math.max(0,(innerHeight*.7-box.top)/box.height)))
}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update()
const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('show');observer.unobserve(target)}}))
all('section:not(#inicio)').forEach(e=>observer.observe(e))
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&!e.target.dataset.failed){e.target.dataset.failed='1';e.target.src='branding/fundo-preto.svg'}},true)
$('#map').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(local.join(', '))
if(!DEMO_MODE&&d.mapa)$('#maps').innerHTML=`<iframe title="Mapa" src="${d.mapa}" loading="lazy"></iframe>`
$('#chat').onclick=()=>DEMO_MODE?$('dialog').showModal():window.open(d.whatsapp,'_blank','noopener,noreferrer')
$('dialog button').onclick=()=>$('dialog').close()
$('form').onsubmit=e=>{e.preventDefault();e.target.reset();$('output').textContent='Simulação concluída. Nenhum dado enviado.'}
