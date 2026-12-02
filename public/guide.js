/* MOVE User Guide / SOP — shared by the MOVE webapps (same file in each app's public/).
   Adds a "User Guide" button to the top bar. Everyone signed in can read; Master Admin and HOD can edit, add, reorder and delete sections.
   Section text format: "## Heading", "1. Step", "- Point", "> Tip", **bold**, blank line = new paragraph. */
(() => {
  // Inline mode (Management App): a page with <div id="guideInline" data-lang="zh|en" data-api="/api/guide"> shows the guide in place.
  const host = () => document.getElementById('guideInline');
  const L = () => ((host()?.dataset.lang || document.documentElement.lang) === 'zh' ? 'zh' : 'en');
  const API = () => host()?.dataset.api || '/api/guide';
  const W = {
    en: { btn: 'User Guide', title: 'User Guide · SOP', search: 'Search the guide…', close: 'Close', print: 'Print', edit: 'Edit', add: '＋ Add section',
      save: 'Save', cancel: 'Cancel', del: 'Delete', delAsk: 'Press again to delete', up: 'Move up', down: 'Move down', tEn: 'Title (English)', tZh: 'Title (中文)',
      bEn: 'Steps (English)', bZh: 'Steps (中文)', fmt: 'Format: “## Heading”, “1. Step”, “- Point”, “> Tip”, **bold**. A blank line starts a new paragraph.',
      none: 'No sections match.', empty: 'Nothing written yet.', loading: 'Loading…', err: 'Could not load the guide — please try again.', saved: 'Saved',
      editNote: 'You can edit this guide (Master Admin / HOD).', toc: 'Contents', hide: 'Hide contents', show: 'Show contents', by: 'Last edited by {u} · {t}', fail: 'Could not save — please try again.', need: 'Enter a title' },
    zh: { btn: '使用指南', title: '使用指南 · SOP', search: '搜索指南…', close: '关闭', print: '打印', edit: '编辑', add: '＋ 新增章节',
      save: '保存', cancel: '取消', del: '删除', delAsk: '再按一次删除', up: '上移', down: '下移', tEn: '标题（English）', tZh: '标题（中文）',
      bEn: '步骤（English）', bZh: '步骤（中文）', fmt: '格式：“## 小标题”、“1. 步骤”、“- 要点”、“> 提示”、**粗体**。空一行开始新段落。',
      none: '没有符合的章节。', empty: '还没有内容。', loading: '加载中…', err: '指南加载失败，请再试。', saved: '已保存',
      editNote: '你可以编辑这份指南（Master Admin / HOD）。', toc: '目录', hide: '收起目录', show: '展开目录', by: '最后修改：{u} · {t}', fail: '保存失败，请再试。', need: '请填写标题' },
  };
  const w = (k, v) => { let s = W[L()][k] || W.en[k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  function md(text) {
    const out = []; let list = null, para = [];
    const flushP = () => { if (para.length) { out.push(`<p>${para.map(inline).join('<br>')}</p>`); para = []; } };
    const flushL = () => { if (list) { out.push(`<${list.t}>${list.items.map(i => `<li>${inline(i)}</li>`).join('')}</${list.t}>`); list = null; } };
    for (const raw of String(text || '').split(/\r?\n/)) {
      const line = raw.trim();
      let m;
      if (!line) { flushP(); flushL(); continue; }
      if ((m = line.match(/^#{2,3}\s+(.*)$/))) { flushP(); flushL(); out.push(`<h4>${inline(m[1])}</h4>`); continue; }
      if ((m = line.match(/^>\s?(.*)$/))) { flushP(); flushL(); out.push(`<div class="gd-tip">${inline(m[1])}</div>`); continue; }
      if ((m = line.match(/^\d+[.)]\s+(.*)$/))) { flushP(); if (list?.t !== 'ol') { flushL(); list = { t: 'ol', items: [] }; } list.items.push(m[1]); continue; }
      if ((m = line.match(/^[-*•]\s+(.*)$/))) { flushP(); if (list?.t !== 'ul') { flushL(); list = { t: 'ul', items: [] }; } list.items.push(m[1]); continue; }
      flushL(); para.push(line);
    }
    flushP(); flushL();
    return out.join('');
  }

  const css = `#gdBox{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:4vh 3vw;box-sizing:border-box;color:var(--ink,#111);font:15px/1.6 Inter,"Noto Sans SC",system-ui,sans-serif;animation:gdFade .15s ease}
.gd-panel{background:var(--bg,#fff);width:min(1200px,100%);height:100%;max-height:920px;overflow:auto;border:1px solid var(--line,#e5e5e5);border-radius:14px;box-shadow:0 24px 80px rgba(0,0,0,.35);animation:gdUp .18s ease}
@keyframes gdFade{from{opacity:0}}@keyframes gdUp{from{opacity:0;transform:translateY(12px) scale(.985)}}
#gdBox[hidden]{display:none}
#gdBox.inline{position:static;inset:auto;z-index:auto;display:block;padding:0;background:transparent;animation:none}#gdBox.inline .gd-panel{width:auto;height:auto;max-height:none;overflow:visible;border:0;border-radius:0;box-shadow:none;background:transparent;animation:none}#gdBox.inline .gd-top{position:static;background:transparent;padding:0 0 12px}#gdBox.inline [data-g=close]{display:none}#gdBox.inline .gd-wrap{min-height:0}#gdBox.inline .gd-side{top:16px;height:auto;max-height:calc(100vh - 32px)}#gdBox.inline .gd-main{padding:16px 0 40px 28px}
.gd-top{position:sticky;top:0;z-index:2;background:var(--bg,#fff);border-bottom:1px solid var(--line,#ddd);padding:12px max(4vw,16px);display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.gd-top h2{margin:0;font-size:20px;flex:1 1 200px;letter-spacing:-.01em}
.gd-top input{flex:1 1 220px;max-width:360px;font-size:16px;min-height:40px;padding:6px 10px;border:1px solid var(--line,#ccc);border-radius:8px;background:var(--bg,#fff);color:inherit}
.gd-b{min-height:40px;padding:6px 14px;border-radius:8px;border:1px solid var(--line,#ccc);background:transparent;color:inherit;cursor:pointer;font:inherit;font-size:14px}
.gd-b.pri{background:var(--ink,#111);color:var(--bg,#fff);border-color:var(--ink,#111)}.gd-b.sm{min-height:32px;padding:3px 10px;font-size:13px}.gd-b.bad{color:var(--bad,#c0392b);border-color:currentColor}
.gd-wrap{display:grid;grid-template-columns:270px minmax(0,1fr);min-height:calc(100% - 65px);transition:grid-template-columns .2s ease}
.gd-wrap.col{grid-template-columns:52px minmax(0,1fr)}
.gd-side{position:sticky;top:65px;align-self:start;height:calc(min(92vh, 920px) - 67px);overflow:auto;border-right:1px solid var(--line,#e5e5e5);padding:12px 10px 20px;box-sizing:border-box}
.gd-tog{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:4px 8px;border:0;border-radius:6px;background:transparent;color:var(--mut,#666);font:inherit;font-size:13px;font-weight:600;cursor:pointer;text-align:left;white-space:nowrap}
.gd-tog:hover{background:var(--soft,#f4f4f4);color:var(--ink,#111)}.gd-tog i{font-style:normal;font-size:16px;line-height:1;width:20px;text-align:center;flex:none}
.gd-wrap.col .gd-tog span,.gd-wrap.col .gd-toc{display:none}
#gdBox .gd-toc{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch;gap:2px;margin:6px 0 0;padding:0!important;border:0!important;background:none;position:static}
.gd-main{min-width:0;width:100%;max-width:960px;box-sizing:border-box;padding:22px max(3vw,24px) 60px}
#gdBox .gd-toc a{display:block;color:var(--mut,#666);text-decoration:none;padding:6px 10px;margin:0;border:0;border-radius:6px;font-size:14px;line-height:1.45;white-space:normal;text-align:left}#gdBox .gd-toc a:hover{background:var(--soft,#f4f4f4);color:var(--ink,#111)}
.gd-sec{border-bottom:1px solid var(--line,#e5e5e5);padding:6px 0 22px;margin-bottom:18px;scroll-margin-top:80px}
.gd-sec h3{font-size:19px;margin:10px 0 8px;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}.gd-sec h3 .n{color:var(--mut,#888);font-weight:500;font-size:15px}
.gd-sec h4{font-size:15px;margin:14px 0 4px}.gd-sec ol,.gd-sec ul{padding-left:22px;margin:6px 0}.gd-sec li{margin:3px 0}.gd-sec p{margin:6px 0}
.gd-tip{border-left:3px solid var(--ink,#111);background:var(--soft,#f6f6f6);padding:8px 12px;margin:8px 0;border-radius:0 6px 6px 0;font-size:14px}
.gd-acts{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}.gd-meta{color:var(--mut,#888);font-size:12px;margin-top:6px}
.gd-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0}.gd-form label{font-size:13px;color:var(--mut,#666);display:grid;gap:4px}
.gd-form input,.gd-form textarea{font:inherit;font-size:15px;padding:8px 10px;border:1px solid var(--line,#ccc);border-radius:8px;background:var(--bg,#fff);color:inherit;width:100%}
.gd-form textarea{min-height:220px;font-family:ui-monospace,Menlo,monospace;font-size:13.5px;line-height:1.5}
.gd-note{color:var(--mut,#777);font-size:13px;margin:0 0 14px}
@media(max-width:760px){#gdBox{padding:0}.gd-panel{max-height:none;border:0;border-radius:0}.gd-wrap,.gd-wrap.col{grid-template-columns:minmax(0,1fr);min-height:0}.gd-side{position:static;height:auto;border-right:0;border-bottom:1px solid var(--line,#e5e5e5)}.gd-wrap.col .gd-tog span{display:inline}.gd-main{padding:16px}#gdBox.inline .gd-main{padding:16px 0 40px}.gd-form{grid-template-columns:minmax(0,1fr)}}
@media print{body:not(:has(#gdBox.inline))>*:not(#gdBox){display:none!important}body:has(#gdBox.inline) *{visibility:hidden}#gdBox.inline,#gdBox.inline *{visibility:visible}#gdBox.inline{position:absolute;left:0;top:0;width:100%}#gdBox{position:static;display:block;padding:0;background:none}.gd-panel{height:auto;max-height:none;overflow:visible;border:0;box-shadow:none}.gd-top,.gd-side,.gd-acts,.gd-note{display:none!important}.gd-wrap{display:block;padding:0;min-height:0}.gd-main{max-width:none;padding:0}.gd-sec{break-inside:avoid-page}}`;

  let S = null, editing = null, q = '';
  const box = document.createElement('div'); box.id = 'gdBox'; box.hidden = true;
  const st = document.createElement('style'); st.textContent = css;

  const T = sec => (L() === 'zh' && sec.title_zh ? sec.title_zh : sec.title_en || sec.title_zh);
  const B = sec => (L() === 'zh' && sec.body_zh ? sec.body_zh : sec.body_en || sec.body_zh);

  async function load() {
    box.querySelector('.gd-main').innerHTML = `<p class="gd-note">${w('loading')}</p>`;
    try { const r = await fetch(API(), { cache: 'no-store' }); if (!r.ok) throw 0; S = await r.json(); }
    catch (e) { box.querySelector('.gd-main').innerHTML = `<p class="gd-note">${w('err')}</p>`; return; }
    draw();
  }
  function draw() {
    if (!S) return;
    box.querySelector('h2').textContent = w('title');
    box.querySelector('input').placeholder = w('search');
    box.querySelector('[data-g=print]').textContent = w('print');
    box.querySelector('[data-g=close]').textContent = '✕ ' + w('close');
    paintTog();
    const ql = q.toLowerCase();
    const list = S.sections.filter(s => !ql || [s.title_en, s.title_zh, s.body_en, s.body_zh].join(' ').toLowerCase().includes(ql));
    box.querySelector('.gd-toc').innerHTML = list.map((s, i) => `<a href="#gd-${s.id}" data-gj="${s.id}">${i + 1}. ${esc(T(s))}</a>`).join('');
    const ed = S.canEdit;
    box.querySelector('.gd-main').innerHTML = (ed ? `<p class="gd-note">${w('editNote')}</p>` : '') +
      (list.length ? list.map((s, i) => editing === s.id ? form(s) : `<section class="gd-sec" id="gd-${s.id}"><h3><span class="n">${i + 1}</span>${esc(T(s))}
        ${ed ? `<span class="gd-acts"><button class="gd-b sm" data-ge="${s.id}">${w('edit')}</button><button class="gd-b sm" data-gu="${s.id}" title="${w('up')}" aria-label="${w('up')}">↑</button><button class="gd-b sm" data-gd="${s.id}" title="${w('down')}" aria-label="${w('down')}">↓</button></span>` : ''}</h3>
        ${md(B(s)) || `<p class="gd-note">${w('empty')}</p>`}${ed && s.updated_by ? `<div class="gd-meta">${esc(w('by', { u: s.updated_by, t: s.updated_at || '' }))}</div>` : ''}</section>`).join('')
        : `<p class="gd-note">${w(q ? 'none' : 'empty')}</p>`) +
      (ed && editing === 'new' ? form({ id: 'new' }) : '') +
      (ed && !editing ? `<p><button class="gd-b" data-ga>${w('add')}</button></p>` : '');
  }
  const form = s => `<section class="gd-sec" id="gd-${s.id}"><div class="gd-form">
    <label>${w('tEn')}<input data-f="title_en" value="${esc(s.title_en)}"></label><label>${w('tZh')}<input data-f="title_zh" value="${esc(s.title_zh)}"></label>
    <label>${w('bEn')}<textarea data-f="body_en">${esc(s.body_en)}</textarea></label><label>${w('bZh')}<textarea data-f="body_zh">${esc(s.body_zh)}</textarea></label></div>
    <p class="gd-note">${w('fmt')}</p><div class="gd-acts" style="margin:0"><button class="gd-b pri" data-gs="${s.id}">${w('save')}</button><button class="gd-b" data-gc>${w('cancel')}</button>
    ${s.id !== 'new' ? `<button class="gd-b bad" data-gx="${s.id}">${w('del')}</button>` : ''}</div></section>`;

  // section list on the left: click to collapse / expand (remembered per browser)
  const getCol = () => { try { return localStorage.getItem('gdTocCol') === '1'; } catch (e) { return false; } };
  function paintTog() {
    const c = box.querySelector('.gd-wrap').classList.contains('col'), t = box.querySelector('.gd-tog');
    t.innerHTML = `<i aria-hidden="true">${c ? '»' : '«'}</i><span>${w(c ? 'show' : 'hide')}</span>`;
    t.title = w(c ? 'show' : 'hide'); t.setAttribute('aria-expanded', String(!c));
  }
  async function post(body) {
    const r = await fetch(API(), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) { alertBar(w('fail')); return null; }
    S = j; return j;
  }
  function alertBar(m) { const n = box.querySelector('.gd-note') || box.querySelector('.gd-main'); const p = document.createElement('p'); p.className = 'gd-note'; p.style.color = 'var(--bad,#c0392b)'; p.textContent = m; n.before(p); setTimeout(() => p.remove(), 4000); }

  box.addEventListener('click', async e => {
    if (e.target === box && !box.classList.contains('inline') && !editing) return close();   // click outside the page closes it
    const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
    if (d.gj) { e.preventDefault(); box.querySelector('#gd-' + d.gj)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (d.g === 'toc') { const c = box.querySelector('.gd-wrap').classList.toggle('col'); try { localStorage.setItem('gdTocCol', c ? '1' : '0'); } catch (x) {} paintTog(); return; }
    if (d.g === 'close') return close();
    if (d.g === 'print') return window.print();
    if (d.ge) { editing = +d.ge; draw(); return; }
    if ('ga' in d) { editing = 'new'; draw(); box.querySelector('#gd-new')?.scrollIntoView(); return; }
    if ('gc' in d) { editing = null; draw(); return; }
    if (d.gs) {
      const sec = b.closest('.gd-sec'), v = f => sec.querySelector(`[data-f=${f}]`).value;
      if (!v('title_en').trim() && !v('title_zh').trim()) return alertBar(w('need'));
      b.disabled = true;
      if (await post({ op: 'save', id: d.gs === 'new' ? null : +d.gs, title_en: v('title_en'), title_zh: v('title_zh'), body_en: v('body_en'), body_zh: v('body_zh') })) { editing = null; draw(); }
      else b.disabled = false;
      return;
    }
    if (d.gx) { if (!d.ok) { d.ok = 1; b.textContent = w('delAsk'); return; } if (await post({ op: 'delete', id: +d.gx })) { editing = null; draw(); } return; }
    if (d.gu || d.gd) { if (await post({ op: 'move', id: +(d.gu || d.gd), dir: d.gu ? -1 : 1 })) draw(); }
  });
  function open() { box.hidden = false; document.body.style.overflow = 'hidden'; editing = null; load(); }
  function close() { box.hidden = true; document.body.style.overflow = ''; }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden && !editing) close(); });

  function mount() {
    document.head.appendChild(st);
    box.innerHTML = `<div class="gd-panel" role="dialog" aria-modal="true"><div class="gd-top"><h2></h2><input type="search"><button class="gd-b" data-g="print"></button><button class="gd-b pri" data-g="close"></button></div>
      <div class="gd-wrap${getCol() ? ' col' : ''}"><aside class="gd-side"><button type="button" class="gd-tog" data-g="toc"></button><div class="gd-toc" role="navigation"></div></aside><div class="gd-main"></div></div></div>`;
    paintTog();
    box.querySelector('input').addEventListener('input', e => { q = e.target.value; draw(); });
    const inline = () => { const h = host(); if (h && !h.contains(box)) { box.classList.add('inline'); h.appendChild(box); box.hidden = false; editing = null; load(); } };
    if (host()) { inline(); new MutationObserver(inline).observe(document.body, { childList: true, subtree: true }); return; }
    if (!document.getElementById('pwBtn')) { new MutationObserver(inline).observe(document.body, { childList: true, subtree: true }); return; }
    document.body.appendChild(box);
    const pw = document.getElementById('pwBtn');
    const btn = document.createElement('button');
    btn.className = 'tbtn'; btn.type = 'button'; btn.id = 'guideBtn'; btn.textContent = w('btn');
    btn.addEventListener('click', open);
    pw.before(btn);
    new MutationObserver(() => { btn.textContent = w('btn'); if (!box.hidden) draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
