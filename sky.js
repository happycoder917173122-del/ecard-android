(() => {
  'use strict';
  const tau=2*Math.PI, rnd=Math.random;
  window.mountSky=(root,{mini,fields,templateId,done,sound})=>{
    const fire=templateId==='T07';
    root.classList.add('sk',fire?'sk-f':'sk-s');
    root.innerHTML=`<canvas></canvas><div class="sk-title"></div><button class="sk-start"></button>`;
    const canvas=root.firstChild, title=canvas.nextSibling, button=root.lastChild;
    const ctx=canvas.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stars=Array.from({length:150},()=>[rnd(),rnd(),rnd()+.35,rnd()*tau]);
    const points=[[.24,.37],[.45,.43],[.57,.31],[.74,.45],[.58,.57],[.4,.62],[.24,.53]];
    let glyphs=[],formedAt=0;
    let w,h,frame,particles=[],count=0,prev=0,stamp=0,final=false,timer,drag=false;
    function resize(){
      w=root.clientWidth||320;h=root.clientHeight||460;
      const scale=Math.min(2,devicePixelRatio);
      canvas.width=w*scale; canvas.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);
      if(mini || reduced)draw(performance.now());
    }
    function spark(x,y,r){
      ctx.beginPath();ctx.moveTo(x,y-r*2);ctx.quadraticCurveTo(x,y,x+r*1.6,y);
      ctx.quadraticCurveTo(x,y,x,y+r*2);ctx.quadraticCurveTo(x,y,x-r*1.6,y);
      ctx.quadraticCurveTo(x,y,x,y-r*2);ctx.fill();
    }
    const tones=['#ffe1a4','#ff94b9','#75eeea','#c6abff','#fff2c3'];
    function burst(x,y,radius,tone){
      const color=tones[tone%tones.length];
      for(let i=0;i<80;i++){
        const a=tau*i/80,s=radius*(.35+rnd()*.7);
        particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:(mini||reduced)?.57:0,color:i%7?color:'#fff'});
      }
      if(particles.length>600)particles.splice(0,particles.length-600);
    }
    function spell(name){
      const mask=document.createElement('canvas');
      mask.width=340;mask.height=100;
      const brush=mask.getContext('2d');
      brush.font='bold 60px system-ui';brush.textAlign='center';brush.textBaseline='middle';
      brush.fillText(name,170,50,310);
      const data=brush.getImageData(0,0,340,100).data;
      glyphs=[];
      for(let y=0;y<100;y+=2)for(let x=0;x<340;x+=2){
        if(data[(y*340+x)*4+3]>110)glyphs.push([x/340,y/340,rnd(),rnd()]);
      }
      formedAt=performance.now();
    }
    function draw(t){
      if(!root.isConnected)return;
      const dt=mini?0:Math.max(0,Math.min(.04,(t-prev)/1000));prev=t;
      ctx.clearRect(0,0,w,h);
      for(const [x,y,r,a] of stars){
        ctx.fillStyle='white';ctx.globalAlpha=.63+.35*Math.sin(t*.001+a);
        if(r>1.28)spark(x*w,y*h,r*1.6);else ctx.fillRect(x*w,y*h,r,r);
      }
      ctx.globalAlpha=1;
      if(fire){
        if(!final && !count && (!stamp || t-stamp>1550 || (mini&&!particles.length))){
          burst(.33*w,.41*h,.62*w,1);burst(.7*w,.28*h,.4*w,0);burst(.7*w,.61*h,.46*w,2);stamp=t;
        }
        for(const p of particles){
          p.t+=dt;const life=p.t,dist=1-Math.exp(-life*1.9);
          const x=p.x+p.vx*dist,y=p.y+p.vy*dist+life*life*w*.1;
          ctx.globalAlpha=Math.max(0,1-life*.72);
          ctx.strokeStyle=p.color;ctx.lineWidth=mini?1:1.6;
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-p.vx*.1,y-p.vy*.1-life*5);ctx.stroke();
          ctx.fillStyle='#fff';ctx.fillRect(x,y,1.4,1.4);
        }
        particles=particles.filter(p=>p.t<1.39);
        if(final){
          const k=reduced?1:1-Math.pow(1-Math.min(1,Math.max(0,t-formedAt)/1250),3);
          ctx.fillStyle='#ffefb2';
          for(const [tx,ty,sx,sy] of glyphs){
            ctx.globalAlpha=.72+.28*Math.sin(sx*60+t/400);
            const size=Math.max(1.5,w/190);
            ctx.fillRect(w*(sx+(tx-sx)*k),h*(sy+(.48-sy)*k)+w*(ty-.147)*k,size,size);
          }
        }
      }else{
        const r=Math.min(w*.108,h*.085);
        ctx.save();ctx.translate(.8*w,.285*h);ctx.rotate(-.3);
        ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.clip();ctx.beginPath();ctx.rect(-r,-r,2*r,2*r);ctx.moveTo(1.35*r,-.32*r);ctx.arc(.4*r,-.32*r,r*.95,0,tau,true);
        ctx.clip('evenodd');ctx.fillStyle='#ffdfa0';ctx.fillRect(-r,-r,2*r,2*r);ctx.restore();
        const pass=(t%3900)/1200;
        if(pass<1){ctx.strokeStyle='#fff9';ctx.beginPath();ctx.moveTo(w*(1-pass),h*(.04+pass*.34));ctx.lineTo(w*(1.19-pass),h*(pass*.34-.03));ctx.stroke();}
        const n=mini?points.length:count;
        points.forEach(([x,y],i)=>{
          const a=x*w,b=y*h;
          if(i){
            ctx.lineWidth=i<n?2:1;ctx.strokeStyle=i<n?'#ffda9e':'#e0dfff66';ctx.setLineDash(i<n?[]:[3,5]);
            ctx.beginPath();ctx.moveTo(points[i-1][0]*w,points[i-1][1]*h);ctx.lineTo(a,b);ctx.stroke();ctx.setLineDash([]);
          }
          ctx.fillStyle=i<=n?'#ffdc90':'#d8dfff';ctx.shadowBlur=15;ctx.shadowColor=ctx.fillStyle;
          spark(a,b,i===n?7:mini?3.8:4.8);ctx.shadowBlur=0;
          if(i===n){ctx.strokeStyle='#ffecab';ctx.beginPath();ctx.arc(a,b,14+Math.sin(t/300)*3,0,tau);ctx.stroke();}
        });
      }
      ctx.globalAlpha=1;
      if(!mini&&!reduced)frame=requestAnimationFrame(draw);
    }
    function next(x,y){
      if(final)return;
      sound();
      if(fire)burst(x??w*(.25+.5*rnd()),y??h*(.27+rnd()*.38),w*.52,count);
      count++;
      const limit=fire?3:points.length;
      if(count>=limit){
        final=true;
        title.textContent=fields.recipient||'送给你';
        title.classList.add('sky-name');
        if(!fire && fields.photo){
          const image=new Image();image.className='sky-photo';image.src=fields.photo;image.alt='回忆照片';root.append(image);
        }
        if(fire){spell(title.textContent);title.classList.add('sky-fire-name');burst(.28*w,.3*h,w*.53,4);burst(.74*w,.53*h,w*.55,1);}
        button.textContent='打开祝福';
        button.onclick=done;
        timer=setTimeout(done,fire?3200:3900);
      }else button.textContent=(fire?'再放一束':'点亮下一颗')+'  '+count+' / '+limit;
      if(reduced)draw(performance.now());
    }
    function touch(e){
      const b=canvas.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
      if(fire)return next(x,y);
      const p=points[count];
      if(p&&Math.hypot(p[0]*w-x,p[1]*h-y)<36)next();
    }
    if(mini){title.remove();button.remove();}
    else{
      title.textContent=fire?'轻触夜空，放三束烟花':'沿着光点，连出你的星座';
      button.textContent=fire?'发射烟花':'点亮第一颗星';
      button.onclick=()=>next();
      canvas.onpointerdown=e=>{drag=true;canvas.setPointerCapture(e.pointerId);touch(e);};
      canvas.onpointermove=e=>{if(drag&&!fire)touch(e);};
      canvas.onpointercancel=canvas.onpointerup=()=>drag=false;
    }
    const observer=new ResizeObserver(resize);observer.observe(root);resize();
    if(!mini&&!reduced)frame=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(frame);clearTimeout(timer);observer.disconnect();};
  };
})();
