const packs = ['PigBlack','Black','White','Purple','Classic','Error','Cold White','ZansWhite V1','MonoChrome','Monster White','Black Knight','LUMEXS','ZansBlack','Pastelcraft','Pixel Perfection Legacy','Pixel Perfection Fidelity','Faithless PvP Edit'];
for (const [button, dialog] of [['show-packs','pack-dialog'],['show-help','help-dialog']]) document.querySelector('#'+button).addEventListener('click',()=>document.querySelector('#'+dialog).showModal());
for(const button of document.querySelectorAll('[data-close]')) button.addEventListener('click',()=>document.querySelector('#'+button.dataset.close).close());
const packList=document.querySelector('#pack-list');
for(const name of packs){const card=document.createElement('article');card.className='pack-card';const image=document.createElement('img');image.src='logo.png';image.alt='';const label=document.createElement('h3');label.textContent=name;card.append(image,label);packList.append(card);}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let motion = !reducedMotion.matches;
try { if (localStorage.getItem('larp-motion') === 'off') motion = false; } catch {}
let introTimer;
function finishIntro() { document.body.classList.add('ready'); clearTimeout(introTimer); }
document.querySelector('#skip-intro').addEventListener('click', finishIntro);
window.addEventListener('keydown', event => { if (event.key === 'Escape') finishIntro(); });
introTimer = setTimeout(finishIntro, 2200);
const motionButton = document.querySelector('#motion-toggle');
function reflectMotion() {
  document.body.classList.toggle('motion-off', !motion);
  motionButton.setAttribute('aria-pressed', String(motion));
  document.querySelector('#motion-label').textContent = motion ? 'Motion on' : 'Motion off';
  if (!motion) finishIntro();
}
motionButton.addEventListener('click', () => { motion = !motion; reflectMotion(); try { localStorage.setItem('larp-motion', motion ? 'on' : 'off'); } catch {} drawBackground(performance.now()); });
reducedMotion.addEventListener('change', event => { if (event.matches) { motion = false; reflectMotion(); } });
reflectMotion();
for (let i=0; i<18; i++) {
  const image = document.createElement('img'); image.src = 'logo.png'; image.className = 'particle'; image.alt = '';
  image.style.width = `${13 + (i*7%18)}px`;
  image.style.left = `${i%2 ? 80 + (i*7%16) : 3 + (i*11%16)}%`;
  image.style.top = `${7 + (i*17%90)}%`;
  image.style.setProperty('--duration', `${60 + i*3}s`); image.style.setProperty('--delay', `${-i*5}s`);
  document.querySelector('#particles').append(image);
}
const canvas = document.querySelector('#waves'), ctx = canvas.getContext('2d');
let width, height, lastFrame = 0;
function resizeCanvas() {
  const scale = Math.min(devicePixelRatio || 1, 2);
  width = innerWidth; height = innerHeight;
  canvas.width = width*scale; canvas.height = height*scale; ctx.setTransform(scale,0,0,scale,0,0);
  drawBackground(performance.now());
}
function drawBackground(now) {
  if (!ctx || !width) return;
  ctx.fillStyle = '#090909'; ctx.fillRect(0,0,width,height);
  const time = motion ? now / 1000 : 0;
  const extent = Math.min(width*.34, Math.max(100, (width-1100)/2 + 160));
  for (const right of [false,true]) {
    for (let layer=0; layer<6; layer++) {
      const edge = right ? width : 0;
      const gradient = ctx.createLinearGradient(edge,0,edge + (right?-extent:extent),0);
      gradient.addColorStop(0, `rgb(${8+layer},${8+layer},${8+layer})`);
      gradient.addColorStop(.66, `rgb(${11+layer*2},${11+layer*2},${11+layer*2})`);
      gradient.addColorStop(.91, `rgb(${24+layer*4},${24+layer*4},${24+layer*4})`);
      gradient.addColorStop(1, '#090909');
      ctx.beginPath(); ctx.moveTo(edge,0);
      for (let row=0; row<=64; row++) {
        const y=row/64, phase=right?1.8:0;
        const fold=(.7+.15*Math.sin(y*4.5+time*.075+phase)+.08*Math.sin(y*8.2-time*.045+phase*.6+layer*.19))*(1-layer*.133);
        ctx.lineTo(edge+(right?-1:1)*extent*fold,y*height);
      }
      ctx.lineTo(edge,height); ctx.closePath(); ctx.fillStyle=gradient; ctx.fill();
    }
  }
}
function frame(now) { if (motion && !document.hidden && now-lastFrame>45) { drawBackground(now); lastFrame=now; } requestAnimationFrame(frame); }
window.addEventListener('resize', resizeCanvas); resizeCanvas(); requestAnimationFrame(frame);


const platformLabels={macos:'macOS',windows:'Windows',linux:'Linux'};
const instructions={macos:'Unzip and open LARP Client Installer.app.',windows:'Unzip and open Install Windows.exe.',linux:'Unzip, then run: bash install-linux.sh'};
let manifest,controller,readyArchive;
async function release(force=false){
 if(manifest&&!force)return manifest;
 const response=await fetch('release.json',{cache:'no-cache',signal:controller?.signal});
 if(!response.ok)throw new Error('Download unavailable. Please try again.');
 const data=await response.json();
 if(!Array.isArray(data.parts)||!data.parts.length||data.parts.some(p=>!/^downloads\/larp-shared-\d{3}\.part$/.test(p.url)||!/^[a-f0-9]{64}$/.test(p.sha256)||!Number.isSafeInteger(p.bytes)||p.bytes<=0)||data.parts.reduce((n,p)=>n+p.bytes,0)!==data.bytes)throw new Error('Invalid download bundle.');
 if(manifest&&manifest.sha256!==data.sha256)readyArchive=undefined;
 manifest=data;document.querySelector('#release-size').textContent=Math.ceil(data.bytes/1024/1024)+' MB';return data;
}
release().catch(()=>{document.querySelector('#release-size').textContent='Complete bundle';});
const buttons=[...document.querySelectorAll('.os-download')],status=document.querySelector('#download-status');
document.querySelector('#cancel-download').addEventListener('click',()=>controller?.abort());
function saveBundle(blob,filename){const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),120000);}
for(const button of buttons)button.addEventListener('click',async()=>{
 if(controller)return;
 const platform=button.dataset.platform;controller=new AbortController();buttons.forEach(b=>b.disabled=true);
 status.classList.remove('error');status.textContent='Preparing your download…';
 const progress=document.querySelector('#download-progress'),meter=document.querySelector('#progress');meter.value=0;
 try{
  const data=await release(true);
  if(!readyArchive){
   progress.hidden=false;document.querySelector('#cancel-download').hidden=false;status.textContent='Keep this tab open while the bundle downloads.';
   const blobs=[];let loaded=0;
   for(const part of data.parts){
    const response=await fetch(part.url+'?sha256='+part.sha256,{signal:controller.signal,cache:'no-store'});if(!response.ok)throw new Error('Download interrupted. Please try again.');
    const chunks=[];let partBytes=0;const reader=response.body.getReader();
    while(true){const {done,value}=await reader.read();if(done)break;chunks.push(value);partBytes+=value.byteLength;
     if(partBytes>part.bytes){await reader.cancel();throw new Error('File verification failed. Please try again.');}
     meter.value=Math.min(99,100*(loaded+partBytes)/data.bytes);
     document.querySelector('#progress-stage').textContent=Math.floor(meter.value)+'% · '+Math.floor((loaded+partBytes)/1024/1024)+' / '+Math.ceil(data.bytes/1024/1024)+' MB';
    }
    const blob=new Blob(chunks);if(partBytes!==part.bytes)throw new Error('Incomplete download. Please try again.');
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('');
    if(hash!==part.sha256)throw new Error('File verification failed. Please try again.');
    blobs.push(blob);loaded+=partBytes;
   }
   if(controller.signal.aborted)throw new DOMException('Canceled','AbortError');
   readyArchive=new Blob(blobs,{type:'application/zip'});
  }
  saveBundle(readyArchive,data.filenames[platform]);
  meter.value=100;document.querySelector('#progress-stage').textContent='100% · bundle verified';
  document.querySelector('#cancel-download').hidden=true;
  status.textContent=instructions[platform];
 }catch(error){status.textContent=error.name==='AbortError'?'Download canceled.':error.message;status.classList.add('error');progress.hidden=true;}
 finally{controller=undefined;buttons.forEach(b=>b.disabled=false);}
});
