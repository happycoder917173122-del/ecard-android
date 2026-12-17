(() => {
  'use strict';
  window.mountMagic=(root,{mini,templateId,fields,sound,done})=>{
    const box=templateId==='T05';
    root.classList.add(box?'mg-box':'mg-mail');
    root.innerHTML=`<div class="mg-sprinkles"></div><div class="mg-object">${box?`
      <svg viewBox="0 0 260 260" width="100%" height="100%" role="img" aria-label="丝带礼盒">
      <ellipse cx="130" cy="233" rx="92" ry="13" fill="#174856" opacity=".24"/>
      <path d="M44 116L151 135L215 109V207L150 237L44 215Z" fill="#e04b34"/>
      <path d="M44 116L151 135V237L44 215Z" fill="#ff7455"/>
      <path d="M84 129L111 134V229L84 224ZM172 135L191 126V218L172 227Z" fill="#ffda79"/>
      <path d="M44 113L151 132L215 106V135L151 161L44 142Z" opacity=".14"/>
      <g class="mg-lid"><path d="M34 97L102 65L226 85V127L151 156L34 136Z" fill="#df3a32"/>
      <path d="M34 97L102 65L226 85L151 119Z" fill="#ff9e70"/><path d="M34 97L151 119V156L34 136Z" fill="#ff654b"/>
      <path d="M82 106L153 73L181 78L110 111V150L82 144ZM56 86L77 77L196 99V139L174 147V109Z" fill="#ffe797"/>
      <path d="M126 92C2 79 86 -18 126 92C172 -30 234 97 126 92" fill="none" stroke="#ffca52" stroke-width="16"/>
      <path d="M126 87C4 73 86 -24 126 87C172 -35 234 91 126 87" fill="none" stroke="#ffeaa1" stroke-width="5"/>
      <circle cx="127" cy="88" r="17" fill="#ffb740"/><circle cx="124" cy="85" r="13" fill="#fff0ae"/></g>
      <path d="M133 177l4 9 9 3-9 3-4 10-3-10-10-3 10-3Z" fill="#ffedb1"/>
      </svg>`:`<div class="mg-envelope"><div></div><b>♥</b></div>`}</div>`;
    for(let i=0;i<22;i++){
      const dot=document.createElement('i');
      dot.style.cssText='left:'+((i*43)%99)+'%;top:'+((i*71)%98)+'%;animation-delay:-'+(i%10)*.54+'s;transform:rotate('+i*34+'deg)';
      root.firstChild.append(dot);
    }
    if(mini)return;
    const button=document.createElement('button');
    button.className='mg-action';
    const note=document.createElement('div');note.className='mg-note';
    root.append(note,button);
    const item=root.querySelector('.mg-object');
    note.textContent=box?'有三层惊喜等你拆开':('写给 '+(fields.recipient||'你'));
    button.textContent=box?'摇一摇礼盒':'轻触火漆，拆信';
    let layer=0,timer,locked=false;
    function step(){
      if(locked)return;
      locked=true;sound();layer++;
      if(box&&layer<3){
        root.classList.add('mg-shake');
        timer=setTimeout(()=>{
          note.textContent=layer===1?'听到了吗？里面有个秘密':'最后一层，准备好了吗？';
          button.textContent=layer===1?'解开丝带':'揭开盒盖';
          root.classList.remove('mg-shake');
          if(layer===2)root.classList.add('mg-untied');
          locked=false;
        },540);
      }else{
        root.classList.add('mg-unfold');
        note.textContent=box?'惊喜揭晓':'见字如面';
        button.hidden=true;timer=setTimeout(done,900);
      }
    }
    button.onclick=step;item.onclick=step;
    let start=0;
    item.onpointerdown=e=>start=e.clientX;
    item.onpointermove=e=>{if(box&&e.buttons&&Math.abs(e.clientX-start)>42)step();};
    let last=null;
    function shake(event){
      if(locked || document.hidden)return;
      const a=event.accelerationIncludingGravity;
      if(!a)return;
      if(last&&Math.hypot(a.x-last.x,a.y-last.y,a.z-last.z)>18)step();
      last={x:a.x,y:a.y,z:a.z};
    }
    if(box&&window.DeviceMotionEvent&&!window.DeviceMotionEvent.requestPermission)
      window.addEventListener('devicemotion',shake);
    return ()=>{clearTimeout(timer);window.removeEventListener('devicemotion',shake);};
  };
})();
