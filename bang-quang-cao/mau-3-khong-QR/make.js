const fs=require('fs'),ot=require('opentype.js'),{chromium}=require('playwright');
const NAME='CAM LÂM AUTO',PHONE='0934.102.246';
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
const Y='#FFC800',K='#0D1015',W='#fff';
const TH={
 'vang-den-do':{top:'#FFD200',name:'#0D1015',sub:'#0D1015',glow:'#FFF3B0',b:['#ff4a3d','#e0101a','#8f0810'],pan:'#0D1015',tx:['#FFD200','#fff','#FFD200'],tile:'#FFD200',ic:'#0D1015',ln:'#4a515c',ft:'#D90B17',lb:'#FFD200',ph:'#fff',ar:'#fff'},
 'den-vang':{top:'#0D1015',name:'#FFC800',sub:'#fff',glow:'#5c6b80',b:['#fff','#e3e8ee','#8f9aa8'],pan:'#FFC800',tx:['#0D1015','#0D1015','#0D1015'],tile:'#0D1015',ic:'#FFC800',ln:'#0D1015',ft:'#0D1015',lb:'#FFC800',ph:'#fff',ar:'#FFC800'},
 'do-trang':{top:'#D90B17',name:'#fff',sub:'#fff',glow:'#ff6a5e',b:['#fff','#e3e8ee','#8f9aa8'],pan:'#fff',tx:['#0D1015','#0D1015','#0D1015'],tile:'#D90B17',ic:'#fff',ln:'#c9ced6',ft:'#0D1015',lb:'#FFD200',ph:'#fff',ar:'#FFD200'}};
const mir=p=>p+`<g transform="scale(-1 1)">${p}</g>`;
const car=`<ellipse cx="0" cy="190" rx="640" ry="250" fill="url(#glow)"/>
 ${mir(`<path d="M300,250H425V352Q425,368 409,368H322Q300,368 300,346Z" fill="#050608"/>
 <path d="M322,104Q350,84 400,88Q428,92 424,116Q418,136 372,136L334,134Z" fill="url(#body)" stroke="#0D1015" stroke-width="5"/>`)}
 <path d="M-200,10C-130,-8 130,-8 200,10C232,20 262,62 306,124C380,136 432,152 446,186C460,222 462,262 454,304C450,328 436,338 410,338H-410C-436,338 -450,328 -454,304C-462,262 -460,222 -446,186C-432,152 -380,136 -306,124C-262,62 -232,20 -200,10Z" fill="url(#body)"/>
 <path d="M-184,26C-120,12 120,12 184,26C208,34 236,74 266,122C160,108 -160,108 -266,122C-236,74 -208,34 -184,26Z" fill="url(#glass)"/>
 <path d="M-120,21L-30,17L-104,112L-196,115Z" fill="#fff" opacity=".22"/>
 ${mir(`<path d="M150,122Q196,150 212,188" fill="none" stroke="#7d8794" stroke-width="5"/>
 <path d="M214,206L432,170Q446,196 444,216L262,238Q226,236 214,206Z" fill="#12161c"/>
 <path d="M236,212L426,182Q434,196 433,206L268,226Q246,226 236,212Z" fill="#fff"/>
 <path d="M300,262L440,246Q446,282 436,304L322,308Z" fill="#12161c"/><path d="M330,280L424,268" stroke="${Y}" stroke-width="11" stroke-linecap="round"/>
 <circle cx="350" cy="205" r="120" fill="url(#lamp)"/>`)}
 <path d="M-192,196Q0,182 192,196L168,262Q160,280 138,280H-138Q-160,280 -168,262Z" fill="#12161c" stroke="#fff" stroke-width="6"/>
 <path d="M-176,214H176M-170,232H170M-164,250H164M-156,267H156" stroke="#5d6672" stroke-width="5"/>
 <path d="M-250,302H250L226,326H-226Z" fill="#12161c"/>`;
// icons drawn in a 100x100 box
const iconsOf=(Y,K)=>[
 `<path transform="rotate(45 50 50)" d="M41,40A21,21 0 0 1 38,4V24H62V4A21,21 0 0 1 59,40V84A9,9 0 0 1 41,84Z" fill="${Y}"/><circle cx="26.5" cy="73.5" r="4.5" fill="${K}"/>`,
 `<path d="M14,66Q14,54 25,52L33,36Q36,31 42,31H60Q66,31 69,36L77,52Q88,54 88,66V80H14Z" fill="${Y}"/><path d="M34,51L40,39H62L68,51Z" fill="${K}"/><circle cx="31" cy="80" r="10" fill="${Y}" stroke="${K}" stroke-width="5"/><circle cx="71" cy="80" r="10" fill="${Y}" stroke="${K}" stroke-width="5"/><path d="M20,5Q21,17 33,18Q21,19 20,31Q19,19 7,18Q19,17 20,5ZM80,3Q81,13 91,14Q81,15 80,25Q79,15 69,14Q79,13 80,3ZM51,4Q52,12 60,13Q52,14 51,22Q50,14 42,13Q50,12 51,4Z" fill="${Y}"/>`,
 `<circle cx="50" cy="50" r="39" fill="none" stroke="${Y}" stroke-width="12"/><path d="M14,46Q50,30 86,46L84,56Q66,56 59,66L57,88H43L41,66Q34,56 16,56Z" fill="${Y}"/><circle cx="50" cy="53" r="7" fill="${K}"/>`];
function svg(dir,name){const t=TH[name],icons=iconsOf(t.ic,t.tile),L=dir=='trai',tx=L?750:450,ax=L?50:890;
 const row=(i,x)=>{const y=795+i*175;return `<g transform="translate(55 ${y})"><rect width="142" height="142" rx="24" fill="${t.tile}"/><g transform="translate(16 16) scale(1.1)">${icons[i]}</g></g>
  ${T(x,B,{x:235,base:y+121,cap:83,maxW:915,anchor:'s',fill:t.tx[i]})}${i<2?`<rect x="235" y="${y+155}" width="910" height="5" fill="${t.ln}"/>`:''}`};
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 1220 1620" width="1220mm" height="1620mm">
 <defs><linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.b[0]}"/><stop offset=".45" stop-color="${t.b[1]}"/><stop offset="1" stop-color="${t.b[2]}"/></linearGradient>
 <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4656"/><stop offset="1" stop-color="#10151c"/></linearGradient>
 <radialGradient id="glow"><stop offset="0" stop-color="${t.glow}"/><stop offset="1" stop-color="${t.top}"/></radialGradient>
 <radialGradient id="lamp"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <rect x="-10" y="-10" width="1220" height="1620" fill="${t.top}"/>
 <g transform="translate(600 426) scale(1.02 .98)">${car}</g>
 ${T('CAM LÂM AUTO',A,{x:600,base:240,cap:165,maxW:1095,fill:t.name})}
 ${T('TRUNG TÂM BẢO DƯỠNG, SỬA CHỮA',B,{x:600,base:317,cap:42,maxW:1095,fill:t.sub})}
 ${T('VÀ NÂNG CẤP Ô TÔ',B,{x:600,base:397,cap:42,maxW:1095,fill:t.sub})}
 <rect x="-10" y="772" width="1220" height="540" fill="${t.pan}"/>
 ${row(0,'BẢO DƯỠNG XE')}${row(1,'CHĂM SÓC XE')}${row(2,'ĐỒ CHƠI XE')}
 <rect x="-10" y="1312" width="1220" height="298" fill="${t.ft}"/>
 ${T('HOTLINE',B,{x:tx,base:1390,cap:42,fill:t.lb})}
 ${T(PHONE,A,{x:tx,base:1558,cap:132,maxW:800,fill:t.ph})}
 <g transform="translate(${L?ax+260:ax} 1348) scale(${L?-1.15:1.15} 1.15)"><path d="M0,58H116V0L226,95L116,190V132H0Z" fill="${t.ar}"/></g></svg>`}
(async()=>{const root='/home/user/Tin-Tuc-Media/bang-quang-cao/mau-3-khong-QR';const br=await chromium.launch();const im=[];
 for(const n in TH){const out=root+'/'+n;fs.mkdirSync(out,{recursive:true});
 for(const d of ['phai','trai']){const s=svg(d,n);fs.writeFileSync(`${out}/bang-mui-ten-${d}.svg`,s);
  let p=await br.newPage();await p.setContent(`<style>@page{size:1220mm 1620mm;margin:0}body{margin:0}svg{display:block}</style>${s}`);
  await p.pdf({path:`${out}/bang-mui-ten-${d}-IN-1220x1620mm.pdf`,width:'1220mm',height:'1620mm',printBackground:true,pageRanges:'1'});
  if(d=='phai'){p=await br.newPage({viewport:{width:1200,height:1600}});await p.setContent(`<style>body{margin:0;overflow:hidden}svg{display:block}</style>${s.replace('-10 -10 1220 1620','0 0 1200 1600').replace('1220mm','1200').replace('1620mm','1600')}`);
  await p.screenshot({path:`${out}/xem-truoc.png`});im.push(fs.readFileSync(`${out}/xem-truoc.png`).toString('base64'))}}}
 // street comparison: top = boards side by side, bottom = 50 m acuity simulation
 const p=await br.newPage({viewport:{width:1680,height:1330}});await p.setContent('<body style="margin:0">');
 await p.evaluate(async im=>{const c=document.createElement('canvas');c.width=1680;c.height=1330;document.body.append(c);const g=c.getContext('2d');
  const sky=g.createLinearGradient(0,0,0,700);sky.addColorStop(0,'#a9c4d6');sky.addColorStop(1,'#dfe3e0');g.fillStyle=sky;g.fillRect(0,0,1680,1330);
  const col=['#b9ab95','#8f9c86','#c9bda8','#9aa3a8','#6f8462','#b59f8b','#7c8f6e','#c4c0b6'];for(let i=0;i<14;i++){g.fillStyle=col[i%8];const h=520+((i*97)%260);g.fillRect(i*125,1010-h,125,h);g.fillStyle='rgba(50,60,65,.35)';for(let y=1035-h;y<960;y+=80)for(let x=18;x<110;x+=48)g.fillRect(i*125+x,y,28,42)}
  g.fillStyle='#a8a39a';g.fillRect(0,1010,1680,130);g.fillStyle='#55585b';g.fillRect(0,1140,1680,190);
  const names=['1. VÀNG – ĐEN – ĐỎ','2. ĐEN – VÀNG','3. ĐỎ – TRẮNG'];
  for(let k=0;k<3;k++){const i=new Image;i.src='data:image/png;base64,'+im[k];await i.decode();const x=30+k*550;g.imageSmoothingQuality='high';g.drawImage(i,x,50,520,693);
   const t=document.createElement('canvas');t.width=82;t.height=110;const q=t.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(i,0,0,82,110);g.drawImage(t,x+110,790,300,400);
   g.fillStyle='rgba(0,0,0,.75)';g.fillRect(x,8,520,40);g.fillRect(x+110,1192,300,34);g.fillStyle='#fff';g.textAlign='center';g.font='bold 26px sans-serif';g.fillText(names[k],x+260,38);g.font='20px sans-serif';g.fillText('Nhìn từ 50 m',x+260,1216)}},im);
 await p.screenshot({path:root+'/so-sanh-3-mau.png'});await br.close()})();
