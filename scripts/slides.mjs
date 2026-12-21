import Pptx from 'pptxgenjs'
import sharp from 'sharp'
import {dados as d} from '../config.js'
const black='101113',white='F4F5F6',silver='BFC4CA'
const media={}
for(let file of ['01-home-desktop','02-home-mobile','03-institucional','04-areas-atuacao','05-atendimento','06-publicacoes','07-contato','mobile-atuacao','mobile-contato']){
 const {data,info}=await sharp('screenshots/'+file+'.png').jpeg({quality:94}).toBuffer({resolveWithObject:true})
 media[file.split('-')[0]==='mobile'?file:file.slice(0,2)]=['data:image/jpeg;base64,'+data.toString('base64'),info.height/info.width]
}
for(let name of ['logo-preto','logo-prata','monograma']){
 const {data,info}=await sharp('branding/'+name+'.svg',{density:400}).png().toBuffer({resolveWithObject:true})
 media[name]=['data:image/png;base64,'+data.toString('base64'),info.height/info.width]
}
for(const commercial of [false,true]){
const ppt=new Pptx()
ppt.layout='LAYOUT_WIDE';ppt.author=d.autor;ppt.title=d.nome
let s,color,n=0
function rect(x,y,w,h,fill,round=false){
 s.addShape(round?'roundRect':'rect',{x,y,w,h,rectRadius:.12,line:{transparency:100},fill:{color:fill}})}
function txt(text,x,y,w,h,fontSize=16,opts={}){
 s.addText(text,{x,y,w,h,fontSize,fontFace:'Arial',color,margin:0,paraSpaceAfter:0,paraSpaceBefore:0,valign:'middle',lang:'pt-BR',...opts})}
function title(t,x,y,w,h,size=36){txt(t,x,y,w,h,size,{fontFace:'Georgia'})}
function pic(key,x,y,w){const [data,r]=media[key];s.addImage({data,x,y,w,h:w*r})}
function laptop(x,y,w){
 const h=w*media['01'][1]
 rect(x-.115,y-.14,w+.23,h+.29,'202226',true);pic('01',x,y,w)
 rect(x-.39,y+h+.13,w+.78,.105,'BFC4CA',true)
 rect(x+w*.4,y+h+.13,w*.2,.05,'858B93',true)}
function phone(key,x,y,w){
 rect(x-.085,y-.14,w+.17,w*media[key][1]+.28,'202226',true)
 pic(key,x,y,w);rect(x+.37*w,y-.09,.26*w,.03,'BFC4CA',true)}

function page(topic){
 const dark=++n%2===1
 s=ppt.addSlide();s.background={color:dark?black:white};color=dark?white:black
 txt(String(n).padStart(2,'0')+'   /   '+topic.toUpperCase(),.62,.31,8,.35,10,{charSpacing:2})
 txt('FÁBIO CAPUCHO    /    ADVOGADO',8.61,.31,4.09,.35,10,{align:'right',charSpacing:1.6})
 rect(.62,.85,12.08,.008,'858B93')
}
function list(items,x,y,w,step=.72,size=15){
 items.forEach((v,i)=>{txt('0'+(i+1),x,y+i*step,.56,step,11,{fontFace:'Georgia'});txt(v,x+.6,y+i*step,w-.61,step,size);rect(x,y+(i+1)*step,w,.007,'858B93')})
}
page('Estudo institucional')
pic('logo-prata',.66,1.66,3.59)
title('Proposta de\npresença digital',.63,2.91,5.11,1.55,33)
txt('Desenvolvimento de site institucional personalizado.',.66,4.74,4.65,.88,16)
txt(d.autor+'   /   '+d.cargo,.66,6.44,5,.4,13)
laptop(5.96,2,6.4)
page('Oportunidade')
title('Uma presença institucional própria no ambiente digital.',.62,1.24,12.1,1,30)
list(['Perfil profissional organizado','Endereço fácil de localizar','Comunicação institucional consistente','Canais de atendimento reunidos','Apresentação das áreas de atuação'],.63,2.74,5.55,.73,15)
pic('03',6.63,2.99,6.08)
page('Identidade visual')
pic('monograma',1.33,1.67,3.33)
pic('logo-prata',.97,5.56,4.06)
title('Geometria e contraste',5.59,1.49,7,.96,32)
txt('A barra do F cruza o arco do C. A mesma assinatura identifica a página no navegador e aparece como marca-d’água na fotografia.',5.63,2.75,6.84,1.32,16)
;['202226','858B93','BFC4CA','DFE2E6','F4F5F6'].forEach((hex,i)=>{rect(5.65+i*1.4,4.43,1.28,.67,hex);txt('#'+hex,5.65+i*1.4,5.19,1.35,.25,10)})
txt('Bodoni Moda e Libre Baskerville nos títulos e destaques.\nManrope e Inter para navegação e leitura.',5.66,5.86,6.93,.89,14)
page('Experiência no computador')
title('Abertura em\ntela cheia',.62,2.1,4.03,1.59,30)
txt('A arquitetura em preto e branco dá o tom da página. O menu fixo acompanha a leitura e destaca a seção atual.',.65,4.05,3.61,1.96,15)
laptop(4.83,1.72,7.48)
page('Experiência no celular')
;['02','mobile-atuacao','mobile-contato'].forEach((key,i)=>{let x=1.46+4.02*i;phone(key,x,1.39,2.33);txt(['Página inicial','Áreas de atuação','Contato'][i],x-.28,6.73,2.89,.4,13,{align:'center'})})
page('Funcionalidades')
title('Da apresentação ao contato',.63,1.26,12,.9,34)
pic('04',.64,2.64,6.89)
list(['Apresentação institucional','Áreas de atuação interativas','Publicações com páginas individuais','Contato pelo WhatsApp após aprovação','Localização no Google Maps','Navegação responsiva'],7.98,2.46,4.69,.69,14)
page('Benefícios esperados')
title('Um canal próprio para o escritório',.62,1.28,12,.92,34)
list(['Presença digital com identidade própria','Informações disponíveis 24 horas por dia','Canais de contato organizados','Dados centralizados para facilitar revisões','Estrutura preparada para expansão futura'],.64,2.64,5.82,.79,15)
pic('06',6.84,2.97,5.85)
if(commercial){
 page('Investimento')
 title('Site institucional personalizado',.62,1.24,12,.87,34)
 rect(.62,2.55,4.74,4.18,black)
 txt('R$ 800,00',.95,2.99,4.12,.91,37,{fontFace:'Georgia',color:white})
 txt('50% na contratação\n50% na entrega',.97,4.28,4.12,.87,17,{color:white})
 txt('Manutenção opcional\nR$ 80,00 mensais',.97,5.59,4.12,.81,15,{color:silver})
 list(['Desenvolvimento front-end e identidade visual conceitual','Layout responsivo','Integração com WhatsApp e Google Maps','SEO técnico inicial e publicação','Duas rodadas de alterações'],5.86,2.34,6.8,.55,14)
 txt('Domínio e hospedagem contratados separadamente.',5.88,5.29,6.78,.41,14,{bold:true})
 txt('Backend, painel administrativo, gerenciamento dinâmico de publicações, agendamento e sistemas personalizados mediante orçamento complementar.',5.88,5.96,6.76,.99,13)
}
page('Cronograma')
title('Sete dias úteis',.64,1.75,5.35,1.09,39)
txt('Prazo estimado após o recebimento dos materiais necessários.',.68,3.23,4.58,1.14,19)
txt('Antes da publicação, o escritório revisa os textos, os canais de atendimento e a identificação profissional.',.68,4.98,4.38,1.41,15)
;[['Dia 1','Levantamento de informações'],['Dia 2','Personalização da identidade'],['Dias 3 e 4','Desenvolvimento das páginas'],['Dias 5 e 6','Revisão e testes de navegação'],['Dia 7','Aprovação e publicação autorizada']].forEach(([when,line],i)=>{let y=1.69+i*.95;rect(5.87,y,6.81,.009,'858B93');txt(when,5.87,y,1.56,.95,14);txt(line,7.51,y,5.17,.95,16)})
page('Encerramento')
title('Uma identidade digital própria para o seu escritório.',.65,1.74,5.34,2.48,29)
txt(d.autor+'\n'+d.cargo+'\n'+d.regiao,.68,4.85,5,1.24,16)
txt([d.telefoneAutor,d.emailAutor].filter(Boolean).join('   /   ')||' ',.68,6.41,5.5,.33,12)
laptop(6.44,2.16,5.88)
await ppt.writeFile({fileName:'apresentacao/'+(commercial?'Proposta_Comercial':'Apresentacao')+'_Fabio_Capucho.pptx'})
}
