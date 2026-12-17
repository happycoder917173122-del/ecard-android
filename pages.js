(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const stage = byId('card');
  for(const [id,[label]] of Object.entries(templates)){
    const b=document.createElement('button');b.dataset.template=id;b.textContent=label;byId('examples').append(b);
  }
  const choices=byId('examples').querySelectorAll('button');
  // Accept only canonical unpadded base64url, including the final partial byte.
  function decode(value) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    const remainder = value.length % 4;
    const tail = alphabet.indexOf(value.slice(-1));
    if (!/^[A-Za-z0-9_-]+$/.test(value) || remainder === 1 ||
        (remainder === 2 && (tail & 15)) || (remainder === 3 && (tail & 3))) throw Error();
    const data = atob(value.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = new Uint8Array(data.length);
    for (let i=0; i<data.length; i++) bytes[i] = data.charCodeAt(i);
    return bytes;
  }

  async function decrypt(hash) {
    if (hash.length > 2800000) throw Error();
    const parts = hash.split('.');
    if (parts.length !== 4 || parts[0] !== '#v1' || parts[1].length !== 43 ||
        parts[2].length !== 16 || parts[3].length < 23) throw Error();
    const key = await crypto.subtle.importKey('raw', decode(parts[1]), 'AES-GCM', false, ['decrypt']);
    const data = await crypto.subtle.decrypt({name:'AES-GCM', iv:decode(parts[2])}, key, decode(parts[3]));
    const card = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(data));
    if (!validCard(card)) throw Error();
    return card;
  }

  function display(card) {
    window.renderCard(stage, card);
    stage.hidden = false;
    byId('status').textContent = '';
  }

  function preview(templateId) {
    for (const button of choices) {
      button.setAttribute('aria-pressed', String(button.dataset.template === templateId));
    }
    display({schemaVersion:1, templateVersion:1, templateId, fields:templates[templateId][3]});
  }

  let generation = 0;
  async function load() {
    const current = ++generation;
    const hash = location.hash;
    stage.replaceChildren();
    stage.hidden = true;
    byId('examples').hidden = byId('demo').hidden = !!hash;
    byId('privacy').hidden = !hash;
    byId('title').textContent = hash ? '有一份祝福等你拆开' : '选一张贺卡试玩';
    if (typeof window.renderCard !== 'function') {
      byId('status').textContent = '贺卡资源加载失败，请刷新页面重试。';
      return;
    }
    if (!hash) return preview('T08');
    if (!window.crypto?.subtle) {
      byId('status').textContent = '请使用新版浏览器打开完整的 HTTPS 链接。';
      return;
    }
    byId('status').textContent = '正在打开贺卡…';
    try {
      const card = await decrypt(hash);
      if (current === generation && hash === location.hash) display(card);
    } catch {
      if (current === generation) {
        byId('status').textContent = '贺卡链接不完整或已损坏，请让对方重新发送完整链接，包含 # 后的全部内容。';
      }
    }
  }
  for (const button of choices) button.onclick = () => preview(button.dataset.template);
  window.addEventListener('hashchange', load);
  load();
})();
