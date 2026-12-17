(() => {
  'use strict';
  const legacy=window.renderCard;
  const base={recipient:'小满',sender:'阿梨',message:'愿你每一次抬头，都有星星回应。\n\n下一次看海，记得把我也带上。',music:'stars'};
  window.templates={
    T08:['星空生日奇遇','连星、许愿、烟花和一封信','生日',{...base,age:'23',photo:'sample.svg'}],
    T03:['草莓许愿屋','亲手点亮生日蜡烛','生日',{...base,age:'19',music:'party'}],
    T05:['惊喜盲盒','拆三层，收一份约定','友情 节日 生日',{...base,surprise:'兑换一次说走就走的野餐',music:'party'}],
    T06:['魔法情书','揭开火漆，读一封手写信','告白 情侣 纪念日 婚礼',{...base,message:'我喜欢和你一起等红灯，\n也喜欢两个人一起慢慢走回家。\n\n如果可以，下次再绕一点远路吧。',music:'letter'}],
    T04:['专属星空','连起属于你的星座','告白 情侣 友情',{...base,photo:'sample.svg'}],
    T07:['名字烟花秀','在夜空中写下名字','节日 生日 婚礼',{...base,music:'party'}],
    T09:['时光电影院','回看一起走过的时光','纪念日 情侣 婚礼 友情',{...base,photo:'sample.svg',more:['dusk.svg','island.svg'],music:'letter'}],
    T01:['小狗送礼物','上拉帽子，打开礼盒','生日',{recipient:'小满',sender:'阿梨',message:'生日快乐！愿你的每个愿望都有人陪你实现。'}],
    T02:['星星相册','拨动星星，翻开相册','生日 纪念日 友情',{photo:'sample.svg',caption:'去年夏天，我们去看海',message:'还记得那天吗？风把我们的帽子吹走了，你却开心得像个小孩。',sender:'小满'}]
  };
  window.validCard=card=>{
    const f=card?.fields,id=card?.templateId;
    const text=(s,max)=>typeof s==='string'&&s.length<=max&&s.trim();
    const photo=s=>typeof s==='string'&&s.length<1800000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(s);
    if(card?.schemaVersion!==1||card.templateVersion!==1||typeof id!=='string'||!Object.prototype.hasOwnProperty.call(templates,id)||
        !text(f?.sender,512)||!text(f.message,16000)||(id!=='T02'&&!text(f.recipient,512)))return false;
    if((id==='T02'||id==='T09'||f.photo!=null)&&!photo(f.photo))return false;
    if(f.more!=null&&(!['T08','T09'].includes(id)||!Array.isArray(f.more)||f.more.length>2||!f.more.every(photo)))return false;
    if(f.music!=null&&!['off','stars','party','letter'].includes(f.music))return false;
    if(f.age && (typeof f.age!=='string'||!/^([1-9][0-9]?)$/.test(f.age)))return false;
    return ['caption','age','surprise'].every(k=>f[k]==null||(typeof f[k]==='string'&&f[k].length<=800));
  };
  const tunes={stars:[60,67,71,76,74,67,64,71,62,69,72,76,79,74,71,67],
    party:[72,76,79,83,84,79,76,74,72,74,76,79,81,77,74,67],
    letter:[57,64,69,72,76,72,69,64,53,60,65,69,72,69,65,60]};
  function music(host,track){
    if(!tunes[track]||!(window.AudioContext||window.webkitAudioContext))return {sound(){},close(){}};
    let context,timer,index=0,enabled=false;
    const key=document.createElement('button');key.className='ec-music';key.textContent='♫ 开启音乐';host.append(key);
    function tone(n,delay=0,volume=.054){
      if(!enabled||document.hidden)return;
      const osc=context.createOscillator(),g=context.createGain(),t=context.currentTime+delay;
      osc.frequency.value=440*2**((n-69)/12);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+1.7);
      osc.connect(g);g.connect(context.destination);osc.start(t);osc.stop(t+1.8);
    }
    const beat=()=>{const n=tunes[track][index++%16];tone(n);if(index%4===1)tone(n-12,0,.04);};
    function close(){enabled=false;clearInterval(timer);context?.close().catch(()=>{});context=null;key.textContent='♫ 开启音乐';}
    key.onclick=()=>{
      if(enabled)return close();
      context=new (window.AudioContext||window.webkitAudioContext)();context.resume().catch(close);
      enabled=true;key.textContent='Ⅱ 暂停音乐';beat();timer=setInterval(beat,track==='party'?310:510);
    };
    function hide(){if(document.hidden)close();}
    document.addEventListener('visibilitychange',hide);
    return {sound(){tone(84,0,.06);tone(91,.1,.04);},close(){close();document.removeEventListener('visibilitychange',hide);}};
  }
  const jobs=new Map();
  function stop(host){jobs.get(host)?.();jobs.delete(host);}
  new MutationObserver(()=>{
    for(const host of jobs.keys())if(!host.isConnected||!host.childElementCount)stop(host);
  }).observe(document.documentElement,{childList:true,subtree:true});
  window.renderCard=(host,card,opts={})=>{
    stop(host);
    const {mini=false,open=false}=opts,fields=card.fields,id=card.templateId;
    if(['T01','T02'].includes(id)){
      legacy(host,card,opts);
      if(!mini&&!open){const audio=music(host.firstChild,fields.music);jobs.set(host,audio.close);}
      return;
    }
    const frame=document.createElement('div');frame.className='story'+(mini?' mini':'');
    host.replaceChildren(frame);
    const audio=mini||open?{close(){},sound(){}}:music(frame,fields.music||'stars');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dispose=[],scene,step=0,version=0;
    const cleanup=fn=>dispose.push(fn);
    const clear=()=>{version++;dispose.splice(0).forEach(fn=>fn());scene?.remove();};
    jobs.set(host,()=>{clear();audio.close();});
    const skip=document.createElement('button');skip.className='ec-skip';skip.textContent='直接阅读';skip.onclick=read;
    if(!mini&&!open)frame.append(skip);
    const photos=[fields.photo,...(fields.more||[])].filter(Boolean);
    function read(){
      clear();skip.remove();scene=document.createElement('div');frame.append(scene);
      scene.className='st-read'+(['T03','T05','T06'].includes(id)?' paper':'');
      scene.innerHTML='<div class="st-sheet" tabindex="0"><strong></strong><span></span><em></em></div><button>再玩一次</button>';
      const sheet=scene.firstChild;
      sheet.firstChild.textContent=fields.recipient||'写给你';
      const span=sheet.children[1];
      if(fields.surprise){const bonus=document.createElement('aside');bonus.textContent='专属礼物 · '+fields.surprise;span.after(bonus);}
      if(fields.photo){const img=new Image();img.src=fields.photo;img.alt='贺卡照片';span.before(img);}
      sheet.lastChild.textContent=fields.sender?'— '+fields.sender:'';
      const message=fields.message||'在这里写下你的祝福…';
      if(['T06','T08'].includes(id)&&!open&&!reduced){
        const list=Array.from(message);let n=0;
        const finish=()=>{clearInterval(t);span.textContent=message;};
        const t=setInterval(()=>{n+=Math.ceil(list.length/100);span.textContent=list.slice(0,n).join('');if(n>=list.length)finish();},40);
        sheet.onclick=finish;cleanup(()=>clearInterval(t));
      }else span.textContent=message;
      scene.lastChild.onclick=()=>window.renderCard(host,card);
      if(open)scene.lastChild.hidden=true;
    }
    function film(done){
      scene.innerHTML='<div class="st-film"><span></span><img alt="回忆照片"><button>下一幕</button></div>';
      let i=0,timer,start;
      const strip=scene.firstChild;
      function show(){
        clearTimeout(timer);
        if(i>=photos.length)return done();
        strip.firstChild.textContent='记忆片段  '+(i+1)+' / '+photos.length;
        const caption=fields.caption||fields.recipient;
        if(caption&&!mini)strip.firstChild.textContent+='  ·  '+caption;
        const img=new Image();img.alt='回忆照片';img.src=photos[i];strip.children[1].replaceWith(img);
        strip.lastChild.textContent=i===photos.length-1?'继续':'下一幕';
        if(!mini&&!reduced)timer=setTimeout(()=>{if(!document.hidden)next();},4200);
      }
      function next(){i++;show();}
      if(mini){strip.firstChild.hidden=true;strip.lastChild.hidden=true;}
      else{strip.lastChild.onclick=next;strip.onpointerdown=e=>start=e.clientX;
        strip.onpointerup=e=>{if(Math.abs(e.clientX-start)>40){i=Math.max(0,i+(e.clientX<start?1:-1));show();}};}
      show();cleanup(()=>clearTimeout(timer));
    }
    const order=id==='T08'?['T04',...(photos.length?['T09']:[]),'T03','T07','T06']:id==='T03'?['T03','T07']:[id];
    function advance(){
      clear();
      const current=mini&&id==='T08'?'T03':order[step++];
      if(!current)return read();
      scene=document.createElement('div');scene.className='story-scene';frame.append(scene);
      const token=version;
      const done=()=>{if(token===version){audio.sound();advance();}};
      if(!mini&&!reduced)scene.addEventListener('pointerdown',()=>{if(navigator.vibrate)navigator.vibrate(12);},{once:true});
      const ctx={mini,fields,templateId:current,reduced,done,sound:audio.sound,cleanup};
      if(current==='T03')window.cakeScene(scene,fields,ctx);
      else if(current==='T09')film(done);
      else {
        const off=(['T04','T07'].includes(current)?window.mountSky:window.mountMagic)(scene,ctx);
        if(off)cleanup(off);
      }
    }
    if(open)read();else advance();
  };
})();
