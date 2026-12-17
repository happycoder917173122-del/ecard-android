// Orthographic scene. Y is the upright axis. Positive Z points towards the viewer.
(() => {
  'use strict';
  const {sin,cos,PI} = Math;
  const tau=2*PI;
  const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
  const colors=['#fd616c','#f5a623','#feffec','#6ac6bb','#c677b5'];

  function renderer(c,age) {
    // These outlines do not vary with the viewing angle.
    const outlines=new Map();
    function shape(fill,d,outline,w=1) {
      if(!outlines.has(d))outlines.set(d,new Path2D(d));
      const path=outlines.get(d);
      c.fillStyle=fill; c.fill(path);
      if(outline){c.lineWidth=w;c.strokeStyle=outline;c.stroke(path);}
    }
    function oval(x,y,rx,ry,fill) {
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
      c.fillStyle=fill;c.fill();
    }
    function gradient(start,end,colors) {
      const g=c.createLinearGradient(start,0,end,0);
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
      return g;
    }
    function light(x,y,r,...colors) {
      const g=c.createRadialGradient(x,y,0,x,y,r);
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
      return g;
    }
    function star(x,y,s,color) {
      c.save(); c.translate(x,y);c.scale(s,s);
      shape(color,'M0 -1 Q.11 -.12 .75 0 Q.11 .12 0 1 Q-.11 .12 -.75 0 Q-.11 -.12 0 -1');c.restore();
    }
    function berry(phase) {
      c.save(); c.rotate(.19*sin(phase));
      shape(light(-6,-23,27,'#ff9778','#f4444a','#ae1031'),
        'M-14 -10 C-16 -20 -6 -35 0 -35 C6 -35 17 -18 14 -9 C12 4 -12 5 -14 -10','#df3047');
      for(let row=0;row<4;row++) {
        for(let k=0;k<9;k++){
          const phi=phase+(k+row*.5)*tau/9;
          if(cos(phi)<0) continue;
          const x=[6,10,12,11][row]*sin(phi),y=-28+row*7+cos(phi)*1.8;
          oval(x,y,1.3*cos(phi),1.9,'#be203a');
          oval(x-.3,y+.5,cos(phi),1.35,'#ffdf91');
        }
      }
      shape('#ffffff88','M-11 -17 Q-8 -29 -3 -28 Q-8 -21 -9 -17 Z');
      shape('#518e65','M-2 -1 Q-7 -7 -18 -4 Q-12 2 -4 2 Q-4 5 1 7 Q6 5 5 2 Q11 4 17 -4 Q6 -5 3 -1Z');
      c.restore();
    }
    function cream(scale) {
      c.save(); c.scale(scale,scale);
      shape(gradient(-16,16,['#f7ceae','#fff9e5','#fffef4','#e4ad8e']),
        'M-15 -7 C-15 -20 1 -13 -4 -28 Q4 -27 9 -17 C21 -9 17 1 0 1 Q-15 1 -15 -7','#edbaa3');
      shape('#ffe8d0','M-13 -5 C-15 -16 5 -15 -4 -28 Q6 -22 0 -14 Q-7 -10 -9 -2Z');
      shape('#fffef4','M-3 0 C-6 -7 9 -11 4 -20 Q13 -12 5 -6 Q2 -4 3 0Z');
      c.restore();
    }
    function candle(height,angle,time,lit,end,held,color) {
      const y=-height;
      oval(0,0,8,2.7,'#e6ac9677');
      c.save();c.beginPath();c.rect(-6,y,12,height);c.clip();
      c.fillStyle=gradient(-6,6,['#f4bfad','#ffffeb','#fff4de','#efad90']);
      c.fillRect(-6,y,12,height);
      c.fillStyle=color;
      for(let j=y-13+angle%tau*14/tau;j<10;j+=14) {
        c.beginPath();c.moveTo(-6,j);c.lineTo(6,j-7);c.lineTo(6,j-1);c.lineTo(-6,j+6);c.fill();
      }
      c.restore();
      oval(0,y,6,2.3,'#fff9e9');
      c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(-2,y-4,0,y-8); c.lineWidth=2;
      c.strokeStyle='#704533'; c.stroke();
      c.save(); c.translate(0,y-6);
      if(lit){
        oval(0,-11,51,51,light(0,-11,51,'#fffaa2ee','#ffbb4770','#ffd34300'));
        c.rotate(.09*sin(time*9+angle)+held*.74); c.scale(1,.97+.09*sin(time*13+angle)-held*.46);
        shape('#ff8525','M0 1 C-15 0 -3 -19 1 -26 C2 -19 16 -1 0 1');
        shape('#fff089','M0 0 C-10 0 0 -15 0 -21 C1 -14 11 -1 0 0');
        oval(0,-5,3.3,5.7,'#fff');
      } else if(end>=0 && end<.7){
        c.globalAlpha=1-end/.7;
        for(let i=0;i<3;i++)oval(6*sin(i+end*8),-i*6-48*end,1+4*end,3+4*end,'#fffef0');
      }
      c.restore();
    }
    function paint(width,height,yaw,pitch,time,lit,end,held,reduced) {
      c.clearRect(0,0,width,height);
      c.save();
      const scale=Math.min(width/320,height/338);
      c.translate(width/2,height/2+scale*29);
      c.scale(scale,scale);
      // A point on a horizontal ring with radius r and height h, after the camera orbit.
      const tilt=sin(pitch),up=cos(pitch);
      function ring(r,a,h=0) {
        const z=r*cos(a);
        return {x:r*sin(a),y:z*tilt-h*up,z};
      }
      function cylinder(r,h,depth,fill,top) {
        const y=-h*up;
        c.fillStyle=fill;c.fillRect(-r,y,r*2,depth*up+.5);
        oval(0,y+depth*up,r,r*tilt,fill);
        oval(0,y,r,r*tilt,top);
      }
      for(let i=0;i<26;i++){
        const x=sin(i*9.8)*width/(2*scale)*.93;
        const y=cos(i*17.4)*height/(2*scale)*.89-29;
        const pulse=sin(time*2+i);
        if(i%3===0)star(x,y,6+3*pulse,i%2?'#ed9375':'#ffffff');
        else oval(x,y,1.8+.9*pulse,1.8+.9*pulse,'#fffdf2');
      }
      // Porcelain plate with gilded edge.
      const base=-87;
      oval(0,99*up,148,141*tilt,light(0,99*up,148,'#a9334155','#bf425633','#da777600'));
      cylinder(127,base-3,7,gradient(-127,127,['#e4a594','#ffd4bd','#fff2d3','#bc5861']),'#f6d09d');
      cylinder(135,base,5,gradient(-135,135,['#b16a3d','#fff4bc','#fde09b','#ca7d4e']),'#d29958');
      oval(0,87*up,132,132*tilt,'#fff6e0');
      oval(0,87*up,121,121*tilt,'#f0c7b2');
      const sponge=gradient(-109,109,['#d68462','#f6bb85','#ffe2a4','#fdb77e','#c57150']);
      const frosting=gradient(-111,111,['#edb299','#ffedd0','#fffbec','#ffefdc','#e7a58e']);
      cylinder(109,0,86,sponge,'#ffdfae');
      cylinder(110,-39,17,frosting,'#ffebd9');
      cylinder(110,-36,6,gradient(-110,110,['#b4334e','#fc6680','#ff9a97','#c5304f']),'#f65b66');
      // Dripping strawberry icing wrapped around the cylinder, clipped to the visible half.
      c.beginPath();c.moveTo(-111,0);c.lineTo(111,0);
      for(let i=0;i<=120;i++) {
        const a=PI/2-i*PI/120;
        const drip=15+Math.pow(.5+.5*cos((a-yaw)*17),1.4)*(13+5*sin((a-yaw)*7));
        const p=ring(111,a,-drip);c.lineTo(p.x,p.y);
      }
      c.closePath();c.fillStyle=gradient(-111,111,['#df6275','#ff92a7','#ffb9c2','#e95772']);c.fill();
      oval(0,0,111,111*tilt,'#ffb7c2');
      oval(0,-2,108,108*tilt,'#ffdfd8');
      oval(0,-2,99,99*tilt,'#fff5df');
      const ordered=(count,r,h)=>Array.from({length:count},(_,i)=>{
        const a=yaw+i*tau/count;
        return {i,a,...ring(r,a,h)};
      }).sort((a,b)=>a.z-b.z);
      for(const p of ordered(34,109,-83)) {
        if(p.z<0) continue;
        c.save();c.translate(p.x,p.y);cream(.64);c.restore();
      }
      for(const p of ordered(24,110,-63)){
        if(p.z>0)oval(p.x,p.y,1.7*cos(p.a),1.7,'#fffbdb');
      }
      // Sugar medallion, seen edge-on at the silhouette.
      if(cos(yaw)>.15){
        const p=ring(112,yaw,-47);
        c.save(); c.transform(cos(yaw),-sin(yaw)*tilt,0,up,p.x,p.y);
        oval(0,1,27,21,'#a3523c');oval(0,0,27,20,'#ffe5a0');oval(0,0,24,17,'#ac364c');
        if(age){
          c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff5cc';c.font='bold 24px Georgia,serif';c.fillText(age,0,1,37);
        }else shape('#fff8df','M0 10 C-25 -5 -7 -17 0 -8 C7 -17 25 -5 0 10');
        c.restore();
      }
      const objects=ordered(14,86,2);
      for(const p of objects)oval(p.x,p.y,16,5,'#debba67a');
      const sticks=ordered(3,37,2);
      for(const p of sticks)p.stick=true;
      for(const p of [...objects,...sticks].sort((a,b)=>a.z-b.z)){
        c.save();c.translate(p.x,p.y);
        if(p.stick)candle([89,78,104][p.i]*up,p.a,time,lit,end,held,['#e43d65','#4caea2','#ed8842'][p.i]);
        else if(p.i%2===0)berry(p.a);else cream(1);
        c.restore();
      }
      if(end>=0&&!reduced){
        for(let i=0;i<90;i++){
          const a=i*2.4,v=105+(i%11)*22;
          const x=cos(a)*v*end,y=-42+(sin(a)*v-160)*end+310*end*end;
          c.save();c.translate(x,y);c.rotate(i+end*5);
          c.fillStyle=colors[i%5];c.fillRect(-2,-5,5,9);c.restore();
        }
      }
      c.restore();
    }
    return paint;
  }

  window.cakeScene=function(host,fields,ctx){
    const {mini,reduced}=ctx;
    const world=document.createElement('div');
    world.className='ck-world'+(mini?' ck-mini':'');
    world.innerHTML='<canvas class="ck-stage" aria-label="草莓奶油蛋糕，拖动可旋转视角"></canvas>';
    host.replaceChildren(world);
    const canvas=world.firstChild, c=canvas.getContext('2d');
    const draw=renderer(c,/^\d{1,3}$/.test(fields.age)?String(fields.age):'');
    const audioClass=window.AudioContext||window.webkitAudioContext;
    const micAvailable=!!(audioClass && navigator.mediaDevices?.getUserMedia && isSecureContext &&
      location.hostname!=='appassets.androidplatform.net');
    let yaw=.12,pitch=.365,lit=!!mini,finished=0,disposed=false;
    let drag,hold=0,frame,last=0,doneTimer,width,height,button,mic,note;
    let stream,ac,recordingTimer,monitor,micSession=0;
    function stopMic(){
      micSession++;clearTimeout(recordingTimer);cancelAnimationFrame(monitor);
      stream?.getTracks().forEach(t=>t.stop());stream=null;
      ac?.close().catch(()=>{});ac=null;
      if(mic){mic.disabled=false;mic.textContent='吹气';}
    }
    function finish(){
      if(!lit||finished||disposed)return;
      stopMic();
      finished=performance.now();lit=false;hold=0;
      ctx.sound('pop');
      note.textContent='愿望已送达！';
      mic.hidden=button.hidden=true;
      doneTimer=setTimeout(()=>{if(!disposed)ctx.done();},reduced?280:1240);
    }
    async function listen(){
      if(disposed||finished||!lit||mic.disabled)return;
      const session=++micSession;
      mic.disabled=true; mic.textContent='聆听中';
      note.textContent='请允许麦克风，仅在本机检测音量';
      try {
        ac=new audioClass();
        await ac.resume();
        if(session!==micSession)return;
        const capture=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:false,autoGainControl:false}});
        if(session!==micSession){capture.getTracks().forEach(t=>t.stop());return;}
        stream=capture;
        const analyser=ac.createAnalyser();analyser.fftSize=1024;
        ac.createMediaStreamSource(stream).connect(analyser);
        const samples=new Float32Array(analyser.fftSize);
        let loudAt=0;
        function check(now){
          if(session!==micSession)return;
          analyser.getFloatTimeDomainData(samples);
          let sum=0;
          for(const x of samples)sum+=x*x;
          if(sum/samples.length>.0036){
            if(!loudAt)loudAt=now;
            if(now-loudAt>240){finish();return;}
          }else loudAt=0;
          monitor=requestAnimationFrame(check);
        }
        note.textContent='对着麦克风持续吹一口气';
        monitor=requestAnimationFrame(check);
        recordingTimer=setTimeout(()=>{stopMic();note.textContent='没听清，可重试或长按吹灭';},6500);
      } catch{
        if(session!==micSession)return;
        stopMic();note.textContent='麦克风不可用，长按也可以吹灭';
      }
    }
    function render(now){
      if(disposed||!width||!height)return;
      const elapsed=finished?(now-finished)/1000:-1;
      const held=hold?limit((now-hold)/880,0,1):0;
      if(button)button.style.setProperty('--ck-held',held);
      draw(width,height,yaw,pitch,reduced?0:now/1000,lit,elapsed,held,reduced);
      if(held===1)finish();
    }
    function resize(){
      width=canvas.clientWidth;height=canvas.clientHeight;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      c.setTransform(dpr,0,0,dpr,0,0);
      render(performance.now());
    }
    function animate(now){
      if(disposed||document.hidden||mini)return;
      if(now-last>=32 && (!reduced || drag || hold || finished || last===0)){
        if(!drag&&!finished&&!reduced)yaw+=Math.min(now-last,50)*.00009;
        last=now;
        render(now);
      }
      frame=requestAnimationFrame(animate);
    }
    function visibility(){
      cancelAnimationFrame(frame);
      if(document.hidden){
        stopMic();hold=0;drag=null;
        if(lit&&note)note.textContent='许个愿，再吹灭蜡烛';
      }else if(!mini)frame=requestAnimationFrame(animate);
    }
    function light(){
      if(disposed||lit||finished)return;
      lit=true;ctx.sound('pop');render(performance.now());
      note.textContent=micAvailable?'许个愿，长按或用麦克风吹气':'许个愿，再吹灭蜡烛';
      button.classList.add('ck-hold');button.textContent='长按吹灭';
      mic.hidden=!micAvailable;
    }
    if(!mini){
      const controls=document.createElement('div');
      controls.className='ck-controls';
      controls.innerHTML='<div class="ck-note" role="status">左右旋转蛋糕，上下改变视角</div><div class="ck-choices"><button type="button">点亮蜡烛</button><button type="button" class="ck-mic" hidden aria-label="打开麦克风吹气">吹气</button></div>';
      world.append(controls);
      note=controls.firstChild;[button,mic]=controls.querySelectorAll('button');
      mic.onclick=listen;
      button.oncontextmenu=e=>e.preventDefault();
      button.onclick=e=>{
        if(!lit)light();
        else if(!e.detail)finish();
        else if(!finished)note.textContent='按住按钮约 1 秒，别松手';
      };
      button.onpointerdown=e=>{
        if(!lit||!e.isPrimary||e.button!==0)return;
        hold=performance.now();button.setPointerCapture(e.pointerId);
      };
      button.onpointerup=button.onpointercancel=button.onlostpointercapture=()=>{hold=0;if(reduced)render(performance.now());};
      canvas.onpointerdown=e=>{
        if(!e.isPrimary||finished)return;
        canvas.setPointerCapture(e.pointerId);
        drag={x:e.clientX,y:e.clientY,yaw,pitch};
      };
      canvas.onpointermove=e=>{
        if(!drag||!e.isPrimary)return;
        yaw=drag.yaw+(e.clientX-drag.x)*tau/width;
        pitch=limit(drag.pitch+(drag.y-e.clientY)/height,.18,.55);
      };
      canvas.onpointerup=e=>{
        if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6&&!lit)light();
        drag=null;
      };
      canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null;};
      document.addEventListener('visibilitychange',visibility);
      visibility();
    }
    const observer=new ResizeObserver(resize);
    observer.observe(canvas);resize();
    ctx.cleanup(()=>{
      disposed=true;clearTimeout(doneTimer);cancelAnimationFrame(frame);stopMic();
      observer.disconnect(); document.removeEventListener('visibilitychange',visibility);
    });
  };
})();
