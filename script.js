{
   const sections = [["Section 1", "What Is the African Diaspora?", "Map slot", "#0b4a2c"], ["Section 2", "Who Was Queen Mother Audley Moore?", "Photo slot", "#c8102e"], ["Section 3", "Pan-Africanism and Black Nationalism", "Image slot", "#121212"], ["Section 4", "Black Women and Radical Activism", "Video slot", "#0b4a2c"], ["Section 5", "Reparations and Black Liberation", "Document slot", "#c8102e"], ["Section 6", "Legacy and Connection to Africana Studies", "Graphic slot", "#121212"]];
   const stops = [["1898", "New Iberia"], ["c. 1919", "New Orleans"], ["1920s", "Harlem"], ["1957", "New Orleans"], ["1963", "Los Angeles"], ["1968", "Detroit"], ["1972", "Ghana"], ["1974", "Dar es Salaam"]];
   const years = ["1898", "c. 1919", "1920s", "1930s", "1950", "1955", "1957", "1962", "1963", "1968", "1972", "1974", "1995", "1997"];
   const srcs = ["Farmer, Queen Mother", "Gomez, Reversing Sail", "Clarke", "Hine", "Karenga", "Asante", "Rogers", "McDuffie (2010)", "Farmer (2016)", "Farmer (2015)"];
   const bars = (n, last = 70, cls = '') => `<div class="bars ${cls}">${Array.from({ length: n }, (_, i) => `<i style="width:${i === n - 1 ? last : 100}%"></i>`).join('')}</div>`;
   const run = t => `<div class="run"><span data-go="1" role="link" tabindex="0" title="Go to contents" style="cursor:pointer">The Diaspora Review ↺ Contents</span><span>${t}</span></div>`;

   const route = () => {
      const W = 400, H = 330, xs = [60, 150, 90, 190, 120, 230, 300, 340], ys = [20, 58, 96, 134, 172, 210, 262, 300];
      let d = `M${xs[0]} ${ys[0]}`; for (let i = 1; i < xs.length; i++) { const my = (ys[i - 1] + ys[i]) / 2; d += ` C ${xs[i - 1]} ${my} ${xs[i]} ${my} ${xs[i]} ${ys[i]}`; }
      let o = `<svg class="rt" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-label="Route of Audley Moore's life from New Iberia to Dar es Salaam">`;
      for (let k = 0; k < 3; k++)o += `<path d="M200 ${226 + k * 9} q 9 -6 18 0 t 18 0 t 18 0 t 18 0" fill="none" stroke="#7fb896" stroke-width="1.4"/>`;
      o += `<text x="281" y="232" fill="#7fb896" font-family="Archivo" font-size="9" font-weight="700">Atlantic</text>`;
      o += `<path d="${d}" fill="none" stroke="#ff4d5e" stroke-width="3.5" stroke-linecap="round"/>`;
      stops.forEach(([y, p], i) => {
         const af = i >= 6, left = xs[i] > 200;
         o += `<circle cx="${xs[i]}" cy="${ys[i]}" r="${af ? 6.5 : 5}" fill="${af ? '#111' : '#fff'}" stroke="${af ? '#3fd17f' : '#ff4d5e'}" stroke-width="2.6"/>`;
         o += `<text x="${left ? xs[i] - 12 : xs[i] + 12}" y="${ys[i] + 4}" text-anchor="${left ? 'end' : 'start'}" font-family="Archivo"><tspan font-size="12" font-weight="900" fill="#ff6b78">${y}</tspan><tspan dx="5" font-size="10" font-weight="700" fill="#f3faf5">${p}</tspan></text>`;
      });
      return o + '</svg>';
   };

   const P = [];
   P.push({ c: 'cover', t: 'Cover', h: `<div class="flag"><i></i><i></i><i></i></div><div class="mast">The Diaspora Review<span>Final project</span></div><h1>From Diaspora to Black Liberation</h1>${route()}<div class="tip"><span>Tap the page or swipe to start reading</span><svg viewBox="0 0 24 24" fill="none" stroke="#ff6b78" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></div><div class="foot"><span>Audley Moore · Pan-Africanism · Black Nationalism</span><span>Werner &amp; Bintao Chi</span></div>` });
   P.push({ t: 'Contents', h: `${run('Contents')}<p class="lab" style="color:var(--green)">In this issue</p><h2 style="margin-bottom:4cqw">Contents</h2><ul class="toc" id="toc"></ul>` });
   P.push({ t: 'Our question', h: `${run('Our question')}<p class="lab" style="color:var(--red)">Research question</p><p class="pull" style="font-size:5.4cqw">How did the history and idea of the African diaspora shape Black nationalism, Pan-Africanism and the activism of Queen Mother Audley Moore?</p><div class="slot" style="flex:1;margin-top:4cqw"><b>Photo slot</b>Caption and credit</div>` });
   sections.forEach(([l, h, slot, col], i) => {
      P.push({ c: 'open', bg: col, t: l, h: `<span class="k" aria-hidden="true">${i + 1}</span><div class="slot dk"><b>${slot}</b>Caption and credit</div><p class="lab" style="color:rgba(255,255,255,.8)">${l}</p><h2>${h}</h2>` });
      P.push({ t: l, h: `${run(l)}<p class="lab" style="color:var(--green)">${l}</p>${bars(5, 64)}${i % 2 ? '<p class="pull">Pull quote<small>Source, page</small></p>' : '<div class="slot" style="height:22cqw;margin:2cqw 0"><b>Image slot</b>Caption</div>'}${bars(4, 52)}<div style="margin-top:auto;border-top:.3cqw solid var(--ink);padding-top:2.4cqw"><p class="lab" style="margin:0">Sources for this section</p>${bars(2, 60)}</div>` });
   });
   P.push({ t: 'Timeline', h: `${run('Timeline')}<h2 style="margin-bottom:4cqw">Timeline</h2><ul class="tl">${years.map((y, i) => `<li><b>${y}</b><i style="width:${55 + ((i * 37) % 40)}%"></i></li>`).join('')}</ul>` });
   P.push({ t: 'Sources', h: `${run('Sources')}<h2 style="margin-bottom:4cqw">Sources</h2><ol class="src">${srcs.map(s => `<li><b>${s}</b><span></span></li>`).join('')}</ol>` });
   P.push({ c: 'backc', t: 'Back cover', h: `<div class="flag" style="margin:-7cqw -7cqw 0"><i></i><i></i><i></i></div><p>The Diaspora Review</p><div style="font:700 3cqw Archivo,Arial,sans-serif;color:#cfd6d1">Final project · Werner &amp; Bintao Chi</div>` });

   const tocItems = [[2, '', 'Our question'], ...sections.map((s, i) => [3 + 2 * i, String(i + 1), s[1]]), [15, '', 'Timeline'], [16, '', 'Sources']];
   const pageHTML = (i) => {
      if (i < 0 || i >= P.length) return ''; const p = P[i];
      const toc = i === 1 ? '' : '';
      let inner = p.h;
      if (i === 1) inner = inner.replace('<ul class="toc" id="toc"></ul>', `<ul class="toc">${tocItems.map(([pg, n, t]) => `<li><button data-go="${pg}"><span class="n">${n}</span><span>${t}</span><span class="p">${pg}</span></button></li>`).join('')}</ul>`);
      const num = (i > 0 && i < P.length - 1 && !p.c) ? `<span class="num">${i}</span>` : '';
      return `<div class="pg">${inner}</div>${num}`;
   };

   const book = document.getElementById('book'), stage = document.getElementById('stage');
   let mode = '', leaves = [], cur = 0, busy = 0;
   const faceCls = (i, side) => { const p = P[i]; return `face ${side} ${p && p.c ? p.c : ''}`; };
   const build = (keepPage) => {
      const spread = stage.clientWidth >= 760; mode = spread ? 'spread' : 'single';
      book.className = 'book ' + mode; book.innerHTML = ''; leaves = [];
      const n = spread ? Math.ceil(P.length / 2) : P.length;
      for (let k = 0; k < n; k++) {
         const fi = spread ? 2 * k : k, bi = spread ? 2 * k + 1 : -1;
         const el = document.createElement('div'); el.className = 'leaf';
         const f = P[fi], b = P[bi];
         el.innerHTML = `<div class="${faceCls(fi, 'front')}" style="${f && f.bg ? 'background:' + f.bg : ''}">${pageHTML(fi)}${fi < P.length - 1 ? '<span class="curl" aria-hidden="true"></span>' : ''}</div><div class="${spread ? faceCls(bi, 'back') : 'face back'}" style="${spread && b && b.bg ? 'background:' + b.bg : ''}">${spread ? pageHTML(bi) : ''}</div>`;
         book.appendChild(el); leaves.push(el);
      }
      cur = spread ? Math.floor((keepPage + 1) / 2) : keepPage;
      leaves.forEach((el, k) => el.classList.toggle('flipped', k < cur));
      layout(); stack(); ui();
   };
   const layout = () => {
      const spread = mode === 'spread', aw = stage.clientWidth - 24, ah = stage.clientHeight - 24;
      const ratio = 1.32; let pw = Math.min(spread ? aw / 2 : aw, ah / ratio); pw = Math.max(150, pw);
      book.style.setProperty('--pw', pw + 'px'); book.style.setProperty('--ph', pw * ratio + 'px'); book.style.setProperty('--n', spread ? 2 : 1);
      const L = leaves.length;
      book.style.transform = spread ? (cur === 0 ? `translateX(${-pw / 2}px)` : cur === L ? `translateX(${pw / 2}px)` : 'none') : 'none';
   };
   const stack = () => { const L = leaves.length; leaves.forEach((el, k) => { el.style.zIndex = k < cur ? k + 1 : L - k + 1; }); };
   const lastFlip = () => mode === 'spread' ? leaves.length : leaves.length - 1;
   const pagesShown = () => { if (mode === 'single') return [cur]; const l = 2 * cur - 1, r = 2 * cur; return [l, r].filter(i => i >= 0 && i < P.length); };
   const ui = () => {
      leaves.forEach((el, k) => { const vis = mode === 'spread' ? (k === cur || k === cur - 1) : k === cur; el.querySelectorAll('button,[data-go]').forEach(b => b.tabIndex = vis ? 0 : -1); });
   };
   const turn = (dir) => {
      if (dir > 0 && cur >= lastFlip()) return false; if (dir < 0 && cur <= 0) return false;
      const k = dir > 0 ? cur : cur - 1, el = leaves[k];
      el.style.zIndex = leaves.length + 5; el.classList.add('turning');
      el.classList.toggle('flipped', dir > 0); cur += dir; layout(); ui();
      clearTimeout(el._t); el._t = setTimeout(() => { el.classList.remove('turning'); stack(); }, 900);
      return true;
   };
   const go = (page) => {
      const target = mode === 'spread' ? Math.floor((page + 1) / 2) : page; const dir = Math.sign(target - cur); if (!dir) return;
      let n = Math.abs(target - cur); const step = () => { if (n-- <= 0) return; turn(dir); setTimeout(step, 140); }; step();
   };

   addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') { turn(1); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'PageUp') { turn(-1); e.preventDefault(); } if (e.key === 'Home') go(0); if (e.key === 'End') go(P.length - 1); });
   let sx = null, sy = 0;
   stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
   stage.addEventListener('pointerup', e => {
      if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      const g = e.target.closest('[data-go]'); if (g && Math.abs(dx) < 10) { go(+g.dataset.go); return; }
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { turn(dx < 0 ? 1 : -1); return; }
      if (Math.abs(dx) < 10) {
         const r = book.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
         if (mode === 'spread') { const mid = e.clientX - stage.getBoundingClientRect().left > stage.clientWidth / 2; turn(mid ? 1 : -1); } else turn(x < .35 ? -1 : 1);
      }
   });
   book.addEventListener('keydown', e => { const g = e.target.closest('[data-go]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); go(+g.dataset.go); } });
   const ro = new ResizeObserver(() => {
      const m = stage.clientWidth >= 760 ? 'spread' : 'single';
      if (m !== mode) { const keep = mode ? pagesShown().slice(-1)[0] || 0 : 0; build(keep); } else layout();
   });
   ro.observe(stage);
}
