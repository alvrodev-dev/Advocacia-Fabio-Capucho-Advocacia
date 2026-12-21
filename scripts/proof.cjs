const s=require('sharp'),fs=require('fs'),dir=process.argv[2]||'screenshots',a=fs.readdirSync(dir).filter(x=>/\.png$/i.test(x)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));console.log(a)
const w=330,h=194
Promise.all(a.map(async(x,i)=>({input:await s(dir+'/'+x).resize(w-4,h-4,{fit:'contain',background:'#aaa'}).png().toBuffer(),left:i%3*w,top:Math.floor(i/3)*h}))).then(l=>s({create:{width:w*3,height:Math.ceil(a.length/3)*h,channels:3,background:'#aaa'}}).composite(l).png().toFile('documentacao/'+(process.argv[3]||'site')+'.png'))
