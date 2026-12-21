import fs from 'node:fs'
import sharp from 'sharp'
import {dados as d} from '../config.js'
const save=fs.writeFileSync
for(const name of ['bodoni-moda','inter','manrope','libre-baskerville']){
 let dir='node_modules/@fontsource/'+name+'/'
 fs.copyFileSync(dir+'files/'+name+'-latin-400-normal.woff2','assets/fonts/'+name+'.woff2')
 fs.copyFileSync(dir+'LICENSE','documentacao/'+name+'.txt')
}
fs.copyFileSync('node_modules/lucide-static/LICENSE','documentacao/lucide.txt')
save('assets/js/icons.js','export default '+JSON.stringify(Object.fromEntries(['arrow-up-right','arrow-right','arrow-down','arrow-up','menu','x','map-pin','plus','message-circle'].map(k=>[k,fs.readFileSync('node_modules/lucide-static/icons/'+k+'.svg','utf8')]))))
const mark='<path d="M7 91V9H86V17H16V45H55V53H16V91Z"/><path d="M94 34C75 17 44 22 35 41H45C54 29 76 28 89 41ZM31 57C30 89 70 106 95 82L89 76C69 94 39 81 40 57Z"/>'
for(const name of ['logo-principal','logo-horizontal','logo-preto','logo-branco','logo-prata','monograma','favicon','fundo-preto','fundo-branco']){
 const square=['monograma','favicon'].includes(name),stack=name==='logo-principal'||name.startsWith('fundo'),bg=name==='favicon'||name==='fundo-preto'?'#101113':name==='fundo-branco'?'white':''
 const color=['logo-preto','fundo-branco'].includes(name)?'#101113':name==='logo-branco'?'white':'#BFC4CA'
 save('branding/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${square?'100 100':stack?'520 300':'520 100'}" fill="${color}"><title>${d.nome}</title>${bg?'<rect width="100%" height="100%" fill="'+bg+'"/>':''}<g transform="translate(${stack?'210 40':'0 0'})">${mark}</g>${square?'':`<g transform="translate(${stack?'260 154':'319 0'})" text-anchor="middle"><text font-family="Georgia,serif" y="49" font-size="37" letter-spacing="4">${d.profissional.toUpperCase()}</text><text y="82" font-family="Arial,sans-serif" font-size="16" letter-spacing="9">ADVOGADO</text></g>`}</svg>`)
}
for(const [i,id] of [417273,210158,3184465,273209,323780,3184292,3184460,323705,2883049].entries()){
 await sharp('scripts/originais/hd'+id+'.jpg').resize(i===0?2300:1150).greyscale().webp({quality:87}).toFile('assets/images/'+i+'.webp')
}
