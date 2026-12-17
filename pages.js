(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const stage = byId('card');
  const choices = byId('examples').querySelectorAll('button');
  const samples = {
    T01: {
      recipient:'小满', sender:'阿梨',
      message:'生日快乐！\n愿你每天都有好奇心，每个愿望都有人陪你实现。'
    },
    T02: {
      photo:'sample.svg', caption:'去年夏天，我们去看海', sender:'小满',
      message:'还记得那天吗？\n风把我们的帽子吹走了，你却开心得像个小孩。新的一岁，也一起去海边吧。\n\n生日快乐，老朋友。'
    }
  };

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

  function valid(card) {
    if (card?.schemaVersion !== 1 || card.templateVersion !== 1) return false;
    const f = card.fields;
    const text = (value, max) => typeof value === 'string' && value.length <= max && value.trim();
    if (!text(f?.sender,512) || !text(f.message,16000)) return false;
    if (card.templateId === 'T01') return !!text(f.recipient,512);
    return card.templateId === 'T02' &&
      (f.caption == null || (typeof f.caption === 'string' && f.caption.length <= 768)) &&
      typeof f.photo === 'string' && /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(f.photo);
  }

  async function decrypt(hash) {
    if (hash.length > 2800000) throw Error();
    const parts = hash.split('.');
    if (parts.length !== 4 || parts[0] !== '#v1' || parts[1].length !== 43 ||
        parts[2].length !== 16 || parts[3].length < 23) throw Error();
    const key = await crypto.subtle.importKey('raw', decode(parts[1]), 'AES-GCM', false, ['decrypt']);
    const data = await crypto.subtle.decrypt({name:'AES-GCM', iv:decode(parts[2])}, key, decode(parts[3]));
    const card = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(data));
    if (!valid(card)) throw Error();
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
    display({schemaVersion:1, templateVersion:1, templateId, fields:samples[templateId]});
  }

  let generation = 0;
  async function load() {
    const current = ++generation;
    const hash = location.hash;
    stage.replaceChildren();
    stage.hidden = true;
    byId('examples').hidden = byId('demo').hidden = !!hash;
    byId('privacy').hidden = !hash;
    byId('title').textContent = hash ? '有一份祝福等你拆开' : '选一张生日贺卡试玩';
    if (typeof window.renderCard !== 'function') {
      byId('status').textContent = '贺卡资源加载失败，请刷新页面重试。';
      return;
    }
    if (!hash) return preview('T01');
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
