/* Seasonal decorations for Stake at Best.
   Christmas: until 26 Dec 2026 (removed automatically on 27 Dec, East Africa Time).
   New Year:  27 Dec 2026 until 3 Jan 2027 (removed automatically on 4 Jan 2027).
   After that this script does nothing. */
(function () {
  try {
    var eat = Date.now() + 3 * 3600 * 1000; // East Africa Time (UTC+3)
    var xmasFrom = Date.UTC(2026, 11, 1), nyFrom = Date.UTC(2026, 11, 27), nyTo = Date.UTC(2027, 0, 4);
    var mode = eat >= xmasFrom && eat < nyFrom ? 'xmas' : (eat >= nyFrom && eat < nyTo ? 'ny' : '');
    if (!mode) return;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var xmas = mode === 'xmas';

    var css = '.sz-lights{position:fixed;top:0;left:0;right:0;height:22px;z-index:1001;pointer-events:none;display:flex;justify-content:space-between;overflow:hidden;padding:0 4px}' +
      '.sz-lights:before{content:"";position:absolute;left:0;right:0;top:3px;height:2px;background:rgba(255,255,255,.18)}' +
      '.sz-b{position:relative;top:4px;width:9px;height:13px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;flex:none;box-shadow:0 0 10px 2px currentColor;background:currentColor;animation:szTw 1.6s ease-in-out infinite}' +
      '.sz-b:nth-child(odd){animation-delay:.5s}.sz-b:nth-child(3n){animation-delay:1s}' +
      '@keyframes szTw{0%,100%{opacity:1}50%{opacity:.35}}' +
      '.sz-chip{position:fixed;left:16px;right:16px;margin:0 auto;width:fit-content;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:1001;max-width:calc(100% - 32px);box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:999px;font:600 13px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#fff;box-shadow:0 8px 28px rgba(0,0,0,.45);animation:szIn .6s ease both}' +
      '.sz-chip.xmas{background:linear-gradient(135deg,#b3122b,#0f7a3d);border:1px solid rgba(255,255,255,.35)}' +
      '.sz-chip.ny{background:linear-gradient(135deg,#1a1240,#7a5a00);border:1px solid rgba(255,215,0,.6)}' +
      '.sz-chip button{all:unset;cursor:pointer;opacity:.8;padding:0 4px;font-size:16px;line-height:1}.sz-chip button:hover{opacity:1}' +
      '@keyframes szIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}' +
      '.sz-fx{position:fixed;inset:0;width:100%;height:100%;z-index:1000;pointer-events:none}';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    // String lights along the top edge
    var cols = xmas ? ['#ff3b4e', '#ffd43b', '#3ddc84', '#4dabf7'] : ['#ffd700', '#fff3b0', '#ff9f1c', '#ffffff'];
    var lights = document.createElement('div'); lights.className = 'sz-lights'; lights.setAttribute('aria-hidden', 'true');
    var n = Math.max(12, Math.floor(window.innerWidth / 34));
    for (var i = 0; i < n; i++) { var b = document.createElement('span'); b.className = 'sz-b'; b.style.color = cols[i % cols.length]; if (reduce) b.style.animation = 'none'; lights.appendChild(b); }
    document.body.appendChild(lights);

    // Greeting chip
    var chip = document.createElement('div'); chip.className = 'sz-chip ' + mode; chip.setAttribute('role', 'status');
    chip.innerHTML = '<span>' + (xmas ? '🎄 Merry Christmas from Stake at Best! 🎁' : '🎆 Happy New Year 2027 from Stake at Best! 🥂') + '</span><button aria-label="Close" type="button">✕</button>';
    chip.querySelector('button').onclick = function () { chip.remove(); };
    document.body.appendChild(chip);
    setTimeout(function () { if (chip.parentNode) chip.remove(); }, 20000);

    if (reduce) return;

    // Falling snow (Christmas) or confetti + fireworks (New Year)
    var cv = document.createElement('canvas'); cv.className = 'sz-fx'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var cnt = W < 600 ? 35 : 70, P = [], F = [], i2;
    var cc = ['#ffd700', '#ff4d6d', '#4dabf7', '#3ddc84', '#ffffff', '#ff9f1c'];
    function mk(init) {
      return xmas ? { x: Math.random() * W, y: init ? Math.random() * H : -10, r: 1 + Math.random() * 3, v: .4 + Math.random() * 1.1, d: Math.random() * Math.PI * 2 }
        : { x: Math.random() * W, y: init ? Math.random() * H : -10, w: 4 + Math.random() * 5, h: 7 + Math.random() * 6, v: .7 + Math.random() * 1.6, d: Math.random() * Math.PI * 2, a: Math.random() * 6, c: cc[(Math.random() * cc.length) | 0] };
    }
    for (i2 = 0; i2 < cnt; i2++) P.push(mk(true));
    function burst() {
      var x = W * (.15 + Math.random() * .7), y = H * (.12 + Math.random() * .35), c = cc[(Math.random() * cc.length) | 0];
      for (var k = 0; k < 28; k++) { var a = k / 28 * Math.PI * 2, s = 1.5 + Math.random() * 2.2; F.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, c: c }); }
    }
    var last = 0, nextB = 0;
    function frame(t) {
      requestAnimationFrame(frame);
      if (document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < P.length; j++) {
        var p = P[j]; p.y += p.v; p.d += .02; p.x += Math.sin(p.d) * .6;
        if (xmas) { ctx.globalAlpha = .85; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
        else { p.a += .08; ctx.globalAlpha = .9; ctx.fillStyle = p.c; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.a)), p.w, p.h * Math.abs(Math.cos(p.a)) + 1); ctx.restore(); }
        if (p.y > H + 12) P[j] = mk(false);
      }
      if (!xmas) {
        if (t > nextB) { burst(); nextB = t + 1400 + Math.random() * 1600; }
        for (var q = F.length - 1; q >= 0; q--) {
          var f = F[q]; f.x += f.vx; f.y += f.vy; f.vy += .03; f.vx *= .985; f.l -= .014;
          if (f.l <= 0) { F.splice(q, 1); continue; }
          ctx.globalAlpha = f.l; ctx.fillStyle = f.c; ctx.fillRect(f.x, f.y, 2.2, 2.2);
        }
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  } catch (e) { }
})();
