/* ECard v1. Only fixed illustrations enter HTML. All fields use plain text. */
(() => {
  'use strict';
  const star = 'M0 -22 Q4 -6 7 -5 L23 0 Q7 4 6 7 L0 23 Q-4 7 -7 6 L-23 0 Q-7 -4 -6 -7Z';
  const gold = 'M0 -21 L7 -8 22 -6 11 5 14 21 0 14 -14 21 -11 5 -22 -6 -7 -8Z';
  const sparks = (color) => [[44,102,.45],[270,85,.28],[292,169,.6],[53,232,.27],[277,295,.45],[63,323,.42],[93,65,.24],[239,339,.25]].map(
    ([x,y,s]) => `<path fill="${color}" d="${star}" transform="translate(${x} ${y}) scale(${s})"/>`
  ).join('');
  const puppy = `
    <g stroke-linecap="round" stroke-linejoin="round">
      ${sparks('#e69728')}
      <path d="M68 135q-14-9-5-14t10 5M267 141l-5 8M59 270l-9 6M285 235q12 6 6 13t-12-6" stroke="#d76047" stroke-width="5" fill="none"/>
      <path d="M92 98l8 9M221 100l8-10M78 154l-11-3M280 323l6 8" stroke="#498e87" stroke-width="5"/>
      <ellipse cx="170" cy="343" rx="109" ry="10" fill="#ad5c32" opacity=".16"/>
      <g stroke="#512f29" stroke-width="3.5">
        <path d="M119 165Q86 155 75 192C65 226 90 241 109 213L128 176Z M221 164Q260 154 264 202C268 237 236 231 225 211L210 172Z" fill="#a55c33"/>
        <path d="M109 179C113 148 140 142 162 146Q180 129 179 146Q200 136 196 151C235 158 226 184 238 201C272 266 63 269 101 201Z" fill="#fffcf0"/>
        <path fill="#c07a44" stroke="none" d="M190 151Q219 153 225 181Q219 213 194 208Q174 203 182 183Z"/>
        <g fill="#462922" stroke="none">
          <ellipse cx="141" cy="192" rx="5" ry="7"/><ellipse cx="199" cy="192" rx="5" ry="7"/>
          <path d="M159 201C160 195 182 195 181 201Q179 209 170 211Q160 208 159 201Z"/>
        </g>
        <path d="M160 218q1 22 12 19q9-1 9-19" fill="#fe8582"/>
        <path d="M170 207v6q-10 14-19 1m19-1q10 14 19 1" fill="none"/>
        <g fill="#ffa397" stroke="none"><ellipse cx="126" cy="209" rx="11" ry="6"/><ellipse cx="214" cy="209" rx="11" ry="6"/></g>
        <g class="ec1-hat">
          <path d="M122 160L134 87L181 147Z" fill="#609d97"/>
          <path d="M131 111l13-4M128 128l27-7M126 146l40-11" stroke="#fff2c4" stroke-width="8" stroke-linecap="butt"/>
          <path d="M122 160L134 87L181 147Z" fill="none"/>
          <rect x="115" y="146" width="73" height="13" rx="7" transform="rotate(-12 151 153)" fill="#ffda80"/>
          <circle cx="134" cy="89" r="11" fill="#f4664f"/>
        </g>
        <rect x="92" y="258" width="156" height="86" rx="7" fill="#e95b45"/>
        <path d="M96 282H245" stroke="#bd382b" stroke-width="7"/>
        <rect x="84" y="244" width="172" height="34" rx="7" fill="#ff7966"/>
        <path d="M153 244h34v100h-34z" fill="#ffd466"/>
        <path d="M166 254Q126 223 125 252T166 254M175 254Q215 223 215 252T175 254M166 260l-29 36 17-3 5 12 12-37 14 37 5-12 16 3-31-36Z" fill="#ffcf62"/>
        <rect x="157" y="243" width="26" height="23" rx="8" fill="#ffe5a1"/>
        <path d="M93 244C93 224 130 225 130 245C130 267 93 266 93 244M210 245C210 225 247 224 247 244C247 266 210 267 210 245" fill="#fffcf0"/>
        <path d="M105 259v-8m12 8v-8m106 8v-8m12 8v-8" stroke-width="2.5"/>
      </g>
      <path class="ec1-arrow" d="M134 59V32m-10 10 10-10 10 10" stroke="#bb4a32" fill="none" stroke-width="4"/>
    </g>`;
  const sky = `
    <g stroke="#f2cb85" stroke-width="1" fill="none">
      <rect x="19" y="19" width="302" height="422" rx="13"/>
      <path d="M29 49Q49 49 49 29H291Q291 49 311 49V411Q291 411 291 431H49Q49 411 29 411Z" opacity=".55"/>
      <path d="M68 29v91m196-91v140m-34-140v48" stroke-dasharray="2 3"/>
      <ellipse cx="166" cy="183" rx="128" ry="45" transform="rotate(-30 166 183)" opacity=".8"/>
      <circle cx="170" cy="177" r="102" opacity=".5" stroke-dasharray="1 6"/>
    </g>
    ${sparks('#fbdd94')}
    <g fill="#f6c973" stroke="#ffe2a1" stroke-linejoin="round" stroke-width="3">
      <path d="${gold}" transform="translate(68 119) rotate(-15) scale(.68)"/>
      <path d="${gold}" transform="translate(264 169) rotate(17) scale(.9)"/>
      <path d="${gold}" transform="translate(230 77) scale(.44)"/>
      <path d="M158 102C60 122 77 260 177 253Q239 248 245 187C187 235 117 175 158 102Z"/>
    </g>
    <path d="M117 183q6 8 13 0m5 19q5 4 11-1" stroke="#965328" fill="none" stroke-linecap="round" stroke-width="3"/>
    <ellipse cx="115" cy="197" rx="7" ry="4" fill="#e38a5b"/>
    <path d="${star}" fill="#fff7d4" transform="translate(191 151) rotate(12) scale(1.4)"/>
    <path d="${star}" fill="#f6cf84" transform="translate(210 116) scale(.35)"/>
    <g fill="#ffe7b5" text-anchor="middle" font-family="Georgia,serif">
      <text x="170" y="310" font-style="italic" font-size="38">For You</text>
      <text x="172" y="333" font-size="9" letter-spacing="4">A STARRY LETTER</text>
    </g>`;
  const illustration = (isDog, mini) => `
    <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="100%" height="100%" viewBox="0 0 340 460">
      ${isDog ? puppy : sky}
      ${mini && isDog ? '<text x="170" y="403" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="32" fill="#a94430">Happy Birthday</text>' : ''}
      ${mini && !isDog ? '<path d="M110 383h40m40 0h40" stroke="#f4ca81"/><path d="'+star+'" transform="translate(170 383) scale(.5)" fill="#f4ca81"/>' : ''}
    </svg>`;
  const make = (parent, tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = 'ec1-' + cls;
    if (text != null) el.textContent = text;
    parent.appendChild(el);
    return el;
  };
  const button = (parent, cls, label, click) => {
    const el = make(parent, 'button', cls, label);
    el.type = 'button';
    el.onclick = click;
    return el;
  };
  function draggable(el, drag, end) {
    let start;
    el.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      start = e;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = e => {
      if (start?.pointerId === e.pointerId) drag(e.clientX - start.clientX, start.clientY - e.clientY);
    };
    el.onpointerup = el.onpointercancel = el.onlostpointercapture = e => {
      if (start?.pointerId !== e.pointerId) return;
      const from = start;
      start = null;
      end(e.clientX - from.clientX, from.clientY - e.clientY, e.type !== 'pointerup');
    };
  }
  function pendant(parent, right) {
    const el = button(parent, 'pendant', '');
    if (right) el.classList.add('ec1-right');
    el.setAttribute('aria-label', '拨动星星');
    el.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 46 100" aria-hidden="true"><path d="M23 0v73" stroke="#ffdfa0" stroke-dasharray="2 2"/><path d="${gold}" transform="translate(23 75) scale(.83)" fill="#ffcf67" stroke="#fff1ba" stroke-width="3" stroke-linejoin="round"/></svg>`;
    let motion, angle = 0;
    function swing(a) {
      motion?.cancel();
      el.style.transform = '';
      if (!el.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      motion = el.animate([a, -.68*a, .45*a, -.28*a, .16*a, -.08*a, 0].map(deg => ({
        transform: 'rotate(' + deg + 'deg)', easing: 'ease-in-out'
      })), 2000);
    }
    draggable(el, dx => {
      motion?.cancel();
      angle = Math.max(-55, Math.min(55, -dx));
      el.style.transform = 'rotate(' + angle + 'deg)';
    }, (_, __, cancelled) => swing(cancelled ? 0 : angle));
    el.onclick = e => { if (!e.detail || Math.abs(angle) < 4) swing(28); angle = 0; };
  }
  function writeName(el, name) {
    const letters = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter().segment(name), s => s.segment)
      : Array.from(name);
    el.setAttribute('aria-label', name);
    letters.forEach((letter, i) => {
      const ink = make(el, 'span', 'ink', letter);
      ink.setAttribute('aria-hidden','true');
      ink.style.animationDelay = (690 + 48 * i) + 'ms';
    });
  }
  window.renderCard = (container, card, {open=false, mini=false}={}) => {
    const dog = card.templateId === 'T01';
    const f = card.fields || {};
    container.replaceChildren();
    const root = make(container, 'div', 'card');
    root.classList.add(dog ? 'ec1-dog' : 'ec1-sky');
    if (mini) {
      root.classList.add('ec1-mini');
      root.innerHTML = illustration(dog, true);
      return;
    }
    const cover = button(root, 'cover', '', e => {
      if (e.detail && ignoreClick) return;
      reveal(false);
    });
    cover.innerHTML = illustration(dog, false);
    make(cover, 'span', 'prompt', dog ? '上拉帽子，拆开礼物' : '轻触封面，打开相册');
    const skip = button(root, 'skip', '直接查看', () => reveal(true));
    let ignoreClick = false;
    if (dog) {
      const hat = cover.querySelector('.ec1-hat');
      draggable(cover, (_, dy) => {
        hat.style.transition = 'none';
        hat.style.transform = 'translateY(' + -Math.min(62, Math.max(0,dy / root.clientHeight * 310)) + 'px)';
      }, (dx, dy, cancelled) => {
        ignoreClick = cancelled || Math.hypot(dx, dy) > 7;
        if (!cancelled && dy >= root.clientHeight * .2) reveal(false);
        hat.style.transition = '';
        hat.style.transform = '';
      });
    }
    function read() {
      const dialog = make(root, 'dialog', 'reader');
      const close = button(dialog, 'done', '返回贺卡', () => {
        if (dialog.close) dialog.close();
        dialog.remove();
      });
      dialog.onclose = () => dialog.remove();
      if (dog) make(dialog, 'strong', 'name', f.recipient);
      if (!dog && f.caption) make(dialog, 'p', 'caption', f.caption);
      make(dialog, 'p', 'text', f.message);
      make(dialog, 'p', 'signature', f.sender);
      if (dialog.showModal) dialog.showModal();
      else dialog.setAttribute('open', '');
      close.focus({preventScroll:true});
    }
    function reveal(instant) {
      if (cover.disabled) return;
      cover.disabled = true;
      skip.remove();
      if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) cover.remove();
      else {
        root.classList.add('ec1-reveal');
        cover.onanimationend = e => { if (e.target === cover) cover.remove(); };
      }
      const page = make(root, 'div', 'page');
      const scroll = make(page, 'div', 'scroll');
      scroll.tabIndex = 0;
      if (dog) {
        make(scroll, 'div', 'title', 'Happy Birthday');
        writeName(make(scroll, 'div', 'name'), f.recipient || '');
      } else {
        const frame = make(scroll, 'div', 'frame');
        if (f.photo === 'sample.svg' || /^data:image\/(?:jpeg|png|webp);base64,/i.test(f.photo || '')) {
          const photo = make(frame, 'img', 'photo');
          photo.alt = '贺卡照片';
          photo.src = f.photo;
        } else {
          make(frame, 'div', 'empty', '✦');
        }
        if (f.caption) make(frame, 'div', 'caption', f.caption);
        pendant(page, false);
        pendant(page, true);
      }
      make(scroll, 'p', 'text', f.message);
      make(scroll, 'p', 'signature', f.sender);
      const bar = make(root, 'div', 'actions');
      button(bar, 'full', '展开阅读', read);
      button(bar, 'again', dog ? '再玩一次' : '合上相册', () => window.renderCard(container, card));
    }
    if (open) reveal(true);
  };
  document.addEventListener('visibilitychange', () => {
    document.querySelectorAll('.ec1-card').forEach(card => {
      card.classList.toggle('ec1-paused', document.hidden);
      for (const el of card.querySelectorAll('.ec1-pendant')) {
        for (const a of el.getAnimations?.() || []) {
          if (document.hidden) a.pause();
          else if (a.playState === 'paused') a.play();
        }
      }
    });
  });
})();
