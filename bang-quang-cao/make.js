const fs=require('fs'),ot=require('opentype.js'),QR=require('qrcode'),{chromium}=require('playwright');
const NAME='CAM LÂM AUTO',PHONE='0934.102.246',MAP='https://maps.app.goo.gl/fBGSkZxRscUJqN4M8';
const load=f=>{const b=fs.readFileSync(f);return ot.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
const A=load('Anton-Regular.ttf'),B=load('BeVietnamPro-Black.ttf');
const capOf=f=>{const b=f.getPath('H',0,0,1000).getBoundingBox();return(b.y2-b.y1)/1000};
// text as outlines: base = baseline, cap = cap height (mm), maxW shrinks to fit
function T(s,f,{x,base,cap,maxW=1e9,anchor='m',fill,extra=''}){s=s.normalize('NFC');
 let size=cap/capOf(f),b=f.getPath(s,0,0,size).getBoundingBox();
 if(b.x2-b.x1>maxW){size*=maxW/(b.x2-b.x1);b=f.getPath(s,0,0,size).getBoundingBox()}
 const w=b.x2-b.x1,ox=(anchor=='m'?x-w/2:anchor=='e'?x-w:x)-b.x1;
 console.log(s,'cap',(size*capOf(f)).toFixed(0),'w',w.toFixed(0),'top',(base+b.y1).toFixed(0));
 return `<path d="${f.getPath(s,ox,base,size).toPathData(2)}" fill="${fill}" ${extra}/>`}
const Y='#FFD600',K='#0B0B0D',R='#E10613',W='#fff';
const star=(x,y,r)=>`<path transform="translate(${x} ${y})" d="M0,${-r}Q${r*.14},${-r*.14} ${r},0Q${r*.14},${r*.14} 0,${r}Q${-r*.14},${r*.14} ${-r},0Q${-r*.14},${-r*.14} 0,${-r}Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`;
function car(c){const s=`stroke="${K}" stroke-width="16" stroke-linejoin="round"`;return `
 <rect x="-445" y="400" width="135" height="125" rx="26" fill="${K}"/><rect x="310" y="400" width="135" height="125" rx="26" fill="${K}"/>
 <rect x="-505" y="128" width="120" height="74" rx="32" fill="${c.body}" ${s}/><rect x="385" y="128" width="120" height="74" rx="32" fill="${c.body}" ${s}/>
 <path d="M-255,14Q0,-22 255,14Q285,20 300,50L372,200L-372,200L-300,50Q-285,20 -255,14Z" fill="${c.body}" ${s}/>
 <path d="M-232,50Q0,24 232,50Q250,53 258,68L312,186L-312,186L-258,68Q-250,53 -232,50Z" fill="${c.glass}" stroke="${K}" stroke-width="10"/>
 <path d="M-400,196Q0,158 400,196Q478,208 486,290L494,405Q494,462 440,462L-440,462Q-494,462 -494,405L-486,290Q-478,208 -400,196Z" fill="${c.body}" ${s}/>`}
const left=`${car({body:'#8A5A2B',glass:'#B99A6B'})}
 <g fill="#5A3511"><path d="M-494,300Q-440,330 -455,380Q-420,350 -400,400Q-370,370 -340,415Q-290,380 -250,420Q-200,385 -160,425Q-80,395 0,430L0,455L-440,455Q-488,455 -488,405Z"/>
 <circle cx="-215" cy="225" r="24"/><circle cx="-165" cy="255" r="12"/><circle cx="-110" cy="215" r="16"/><circle cx="-60" cy="285" r="20"/><circle cx="-190" cy="110" r="30"/><circle cx="-140" cy="80" r="14"/><circle cx="-90" cy="140" r="22"/><circle cx="-245" cy="155" r="13"/></g>
 <circle cx="-335" cy="290" r="78" fill="#E9D9AE" stroke="${K}" stroke-width="16"/><circle cx="-335" cy="318" r="33" fill="${K}"/>
 <path d="M-421,300A87,87 0 0 1 -250,272Z" fill="#6B4218" stroke="${K}" stroke-width="14" stroke-linejoin="round"/>
 <path d="M-290,372q-26,40 0,54q26,-14 0,-54Z" fill="#35B6FF" stroke="${K}" stroke-width="8"/>
 <path d="M-215,418Q-150,332 0,340" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/>`;
const right=`${car({body:'#0A6CFF',glass:'#0C2350'})}
 <path d="M95,46L165,48L95,186L10,186Z" fill="#7CC4FF"/><path d="M190,50L215,52L150,186L118,186Z" fill="#7CC4FF"/>
 <path d="M60,192Q260,190 395,214Q440,222 455,262Q400,228 60,214Z" fill="#9AD0FF"/>
 <circle cx="335" cy="290" r="86" fill="#fff" stroke="${K}" stroke-width="16"/><circle cx="322" cy="292" r="44" fill="${K}"/><circle cx="340" cy="272" r="17" fill="#fff"/>
 <path d="M0,325Q130,335 232,300Q235,425 95,440Q40,445 0,440Z" fill="#fff" stroke="${K}" stroke-width="16" stroke-linejoin="round"/>
 <path d="M58,330V440M118,326V436M175,316V415" stroke="${K}" stroke-width="9"/>`;
function svg(dir){
 const q=QR.create(MAP,{errorCorrectionLevel:'M'}).modules,n=q.size,Q=196,m=Q/(n+8);let qd='';
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.get(r,c))qd+=`M${((c+4)*m).toFixed(3)},${((r+4)*m).toFixed(3)}h${m.toFixed(3)}v${m.toFixed(3)}h-${m.toFixed(3)}z`;
 const L=dir=='trai',ax=L?48:842,qx=L?956:48,tx=L?655:545; // arrow box 310 wide
 const ar=L?'M0,105L125,0V48H310V162H125V210Z':'M310,105L185,0V48H0V162H185V210Z';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 1220 1620" width="1220mm" height="1620mm">
 <defs><clipPath id="l"><path d="M-600,-60H22L-22,60L22,180L-22,300L22,420L-22,560H-600Z"/></clipPath><clipPath id="r"><path d="M600,-60H22L-22,60L22,180L-22,300L22,420L-22,560H600Z"/></clipPath></defs>
 <rect x="-10" y="-10" width="1220" height="1620" fill="${Y}"/>
 ${T('XE DƠ?',A,{x:600,base:392,cap:335,maxW:1090,fill:K})}
 <g transform="translate(600 440)"><g clip-path="url(#l)">${left}</g><g clip-path="url(#r)">${right}</g>
  <path d="M10,-26L-22,60L22,180L-22,300L22,420L4,476" fill="none" stroke="#fff" stroke-width="16" stroke-linejoin="round"/>
  ${star(430,45,62)}${star(520,-15,34)}${star(535,330,38)}
  <g fill="none" stroke="#6B4218" stroke-width="17" stroke-linecap="round"><path d="M-455,98q-24,-24 0,-46t0,-46"/><path d="M-390,92q-24,-24 0,-46t0,-46"/><path d="M-520,104q-24,-24 0,-46t0,-46"/></g></g>
 <rect x="-10" y="950" width="1220" height="410" fill="${K}"/>
 ${T('BẢO DƯỠNG',B,{x:600,base:1082,cap:84,maxW:1100,fill:Y})}
 ${T('CHĂM SÓC XE',B,{x:600,base:1207,cap:84,maxW:1100,fill:W})}
 ${T('ĐỒ CHƠI XE',B,{x:600,base:1344,cap:84,maxW:1100,fill:Y})}
 <rect x="-10" y="1360" width="1220" height="250" fill="${R}"/>
 <g transform="translate(${qx} 1382)"><rect width="196" height="196" rx="10" fill="#fff"/><path d="${qd}" fill="#000"/></g>
 ${T(NAME,A,{x:tx,base:1452,cap:62,maxW:540,fill:Y})}
 ${T(PHONE,A,{x:tx,base:1572,cap:92,maxW:540,fill:W})}
 <g transform="translate(${ax} 1376)"><path d="${ar}" fill="#fff"/></g>
 ${T('GHÉ!',B,{x:ax+(L?190:120),base:1511,cap:60,maxW:200,fill:R})}
 </svg>`}
(async()=>{const out='/home/user/Tin-Tuc-Media/bang-quang-cao';fs.mkdirSync(out,{recursive:true});const br=await chromium.launch();
 for(const d of ['phai','trai']){const s=svg(d);fs.writeFileSync(`${out}/bang-mui-ten-${d}.svg`,s);
  let p=await br.newPage();await p.setContent(`<style>@page{size:1220mm 1620mm;margin:0}body{margin:0}svg{display:block}</style>${s}`);
  await p.pdf({path:`${out}/bang-mui-ten-${d}-IN-1220x1620mm.pdf`,width:'1220mm',height:'1620mm',printBackground:true,pageRanges:'1'});
  p=await br.newPage({viewport:{width:1200,height:1600}});
  await p.setContent(`<style>body{margin:0;overflow:hidden}svg{display:block}</style>${s.replace('-10 -10 1220 1620','0 0 1200 1600').replace('1220mm','1200').replace('1620mm','1600')}`);
  await p.screenshot({path:`${out}/xem-truoc-${d}.png`});
  if(d=='phai'){const b=fs.readFileSync(`${out}/xem-truoc-${d}.png`).toString('base64');
   // 20/20 eye resolves ~1 arcmin: 0.291 mm per metre of distance
   p=await br.newPage({viewport:{width:1560,height:760}});await p.setContent('<body style="margin:0">');
   await p.evaluate(async b=>{const i=new Image;i.src='data:image/png;base64,'+b;await i.decode();const c=document.createElement('canvas');c.width=1560;c.height=760;document.body.append(c);const g=c.getContext('2d');g.fillStyle='#777';g.fillRect(0,0,1560,760);
    [20,35,50].forEach((D,k)=>{const w=Math.round(1200/(.291*D)),h=Math.round(w*4/3),t=document.createElement('canvas');t.width=w;t.height=h;const x=t.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,w,h);g.imageSmoothingQuality='high';g.drawImage(t,15+k*515,60,500,667);g.fillStyle='#fff';g.font='32px sans-serif';g.fillText(D+' m',20+k*515,42)})},b);
   await p.screenshot({path:'dist.png'})}}
 await br.close();
 const {PNG}=require('pngjs'),im=PNG.sync.read(fs.readFileSync(out+'/xem-truoc-phai.png'));console.log('QR',require('jsqr')(new Uint8ClampedArray(im.data),im.width,im.height)?.data)
})();
