/* RD IT Informatique — Décor de Noël
   S'active tout seul du 1er décembre au 6 janvier, puis disparaît.
   Aucun fichier à retirer après les fêtes. */
(function () {
  var d = new Date(), m = d.getMonth(), j = d.getDate();
  var actif = (m === 11) || (m === 0 && j <= 6);
  if (/[?&]noel=1/.test(location.search)) actif = true; // aperçu forcé
  if (!actif || window.__rdNoel) return;
  window.__rdNoel = true;

  var reduit = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Styles ---------- */
  var css = `
  .rdn-banner{position:relative;z-index:9998;display:flex;align-items:center;justify-content:center;gap:.75rem;
    padding:.6rem 2.75rem .6rem 1rem;font-family:inherit;font-weight:500;font-size:14px;line-height:1.35;color:#fff;text-align:center;
    background:linear-gradient(90deg,#7a0f1f,#b3122e 30%,#0f5132 70%,#0b3d26);
    box-shadow:0 2px 14px rgba(0,0,0,.35)}
  .rdn-banner a{color:#ffe08a;font-weight:700;text-decoration:underline;text-underline-offset:3px}
  .rdn-banner a:hover{color:#fff}
  .rdn-banner .rdn-x{position:absolute;right:.6rem;top:50%;transform:translateY(-50%);background:none;border:0;
    color:#fff;opacity:.8;font-size:20px;line-height:1;cursor:pointer;padding:.25rem .45rem;border-radius:6px}
  .rdn-banner .rdn-x:hover{opacity:1;background:rgba(255,255,255,.15)}
  .rdn-garland{position:fixed;top:0;left:0;right:0;height:18px;z-index:9999;pointer-events:none;display:flex;
    justify-content:space-around;overflow:hidden}
  .rdn-garland::before{content:"";position:absolute;left:0;right:0;top:-6px;height:12px;border-bottom:2px solid rgba(255,255,255,.25);
    border-radius:0 0 50% 50%}
  .rdn-garland i{width:8px;height:12px;border-radius:50%;margin-top:4px;animation:rdn-blink 1.6s infinite ease-in-out}
  .rdn-garland i:nth-child(4n+1){background:#ff3b5c;color:#ff3b5c}
  .rdn-garland i:nth-child(4n+2){background:#ffd23f;color:#ffd23f;animation-delay:.4s}
  .rdn-garland i:nth-child(4n+3){background:#2ee6a6;color:#2ee6a6;animation-delay:.8s}
  .rdn-garland i:nth-child(4n+4){background:#3ec5ff;color:#3ec5ff;animation-delay:1.2s}
  @keyframes rdn-blink{0%,100%{opacity:1;box-shadow:0 0 10px 2px currentColor}50%{opacity:.35;box-shadow:none}}
  .rdn-snow{position:fixed;inset:0;pointer-events:none;z-index:9996}
  .rdn-hat{position:absolute;width:26px;height:22px;top:-13px;left:-9px;transform:rotate(-22deg);pointer-events:none;z-index:2}
  .rdn-card{position:fixed;right:18px;bottom:18px;z-index:9995;max-width:290px;padding:14px 16px 14px 14px;border-radius:14px;
    color:#e8f6ff;font-family:inherit;font-size:14px;line-height:1.45;background:rgba(10,22,40,.92);backdrop-filter:blur(8px);
    border:1px solid rgba(255,210,63,.35);box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 24px rgba(255,59,92,.15);
    display:flex;gap:10px;transform:translateY(20px);opacity:0;transition:all .5s ease}
  .rdn-card.on{transform:none;opacity:1}
  .rdn-card b{display:block;color:#ffd23f;margin-bottom:2px}
  .rdn-card a{color:#3ec5ff;font-weight:600}
  .rdn-card .rdn-x{position:absolute;top:4px;right:6px;background:none;border:0;color:#9fb3c8;font-size:16px;cursor:pointer}
  .rdn-card .rdn-ico{font-size:26px;line-height:1}
  @media (prefers-reduced-motion: reduce){.rdn-garland i{animation:none}}
  @media (max-width:640px){.rdn-banner{font-size:13px}.rdn-card{left:12px;right:12px;bottom:12px;max-width:none}}
  `;
  var st = document.createElement('style');
  st.id = 'rdn-style';
  st.textContent = css;
  document.head.appendChild(st);

  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }

  ready(function () {
    var mem = {};
    try { mem = JSON.parse(sessionStorage.getItem('rdNoel') || '{}'); } catch (e) {}
    function save() { try { sessionStorage.setItem('rdNoel', JSON.stringify(mem)); } catch (e) {} }

    /* ---------- Bandeau ---------- */
    if (!mem.banner) {
      var b = document.createElement('div');
      b.className = 'rdn-banner';
      b.setAttribute('role', 'region');
      b.setAttribute('aria-label', 'Message de Noël');
      b.innerHTML = '<span>🎄 <strong>Joyeuses fêtes !</strong> Un PC, une tablette ou un smartphone à offrir ? ' +
        'Conseils, matériel neuf ou reconditionné et mise en service des cadeaux. ' +
        '<a href="tel:+33695954056">06 95 95 40 56</a></span>' +
        '<button class="rdn-x" aria-label="Fermer le message">×</button>';
      document.body.insertBefore(b, document.body.firstChild);
      // Si l'en-tête est fixe, le bandeau se fixe au-dessus et décale l'en-tête
      var hd = document.querySelector('header');
      var fixe = hd && /fixed|sticky/.test(getComputedStyle(hd).position);
      var topInit = hd ? hd.style.top : '';
      function place() {
        if (!fixe || !b.isConnected) return;
        b.style.position = 'fixed'; b.style.top = '0'; b.style.left = '0'; b.style.right = '0';
        hd.style.top = b.offsetHeight + 'px';
      }
      place(); window.addEventListener('resize', place);
      b.querySelector('.rdn-x').onclick = function () {
        b.remove(); if (fixe) hd.style.top = topInit; mem.banner = 1; save();
      };
    }

    /* ---------- Guirlande lumineuse ---------- */
    var g = document.createElement('div');
    g.className = 'rdn-garland';
    g.setAttribute('aria-hidden', 'true');
    var n = Math.max(12, Math.round(window.innerWidth / 55));
    for (var i = 0; i < n; i++) g.appendChild(document.createElement('i'));
    document.body.appendChild(g);

    /* ---------- Bonnet sur le logo ---------- */
    var logo = document.querySelector('header a img, .logo img, header svg, a[class*="logo"] img, a[class*="brand"] img, [class*="brand"] img, [class*="logo"] svg');
    if (logo && logo.parentElement) {
      var p = logo.parentElement;
      if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
      var hat = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      hat.setAttribute('viewBox', '0 0 64 54');
      hat.setAttribute('class', 'rdn-hat');
      hat.setAttribute('aria-hidden', 'true');
      hat.innerHTML = '<path d="M8 42 C14 18 30 4 50 8 C46 14 44 22 46 30 Z" fill="#d41f3a"/>' +
        '<path d="M8 42 C14 18 30 4 50 8" fill="none" stroke="#a3142b" stroke-width="2"/>' +
        '<rect x="2" y="38" width="50" height="12" rx="6" fill="#fff"/>' +
        '<circle cx="50" cy="8" r="7" fill="#fff"/>';
      p.appendChild(hat);
    }

    /* ---------- Petite carte de vœux ---------- */
    if (!mem.card) {
      var c = document.createElement('div');
      c.className = 'rdn-card';
      c.setAttribute('role', 'note');
      c.innerHTML = '<span class="rdn-ico">🎁</span><div><b>Un cadeau high-tech sous le sapin ?</b>' +
        'Je vous aide à l\'installer, transférer vos données et le prendre en main. ' +
        '<a href="/#contact">Me contacter</a></div><button class="rdn-x" aria-label="Fermer">×</button>';
      document.body.appendChild(c);
      setTimeout(function () { c.classList.add('on'); }, 2500);
      c.querySelector('.rdn-x').onclick = function () { c.remove(); mem.card = 1; save(); };
    }

    /* ---------- Neige légère ---------- */
    if (reduit) return;
    var cv = document.createElement('canvas');
    cv.className = 'rdn-snow';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), W, H, flocons = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
    function taille() {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    taille(); window.addEventListener('resize', taille);
    var nb = Math.round(Math.min(90, W / 16));
    for (var k = 0; k < nb; k++) flocons.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.2 + .6,
      v: Math.random() * .6 + .3, o: Math.random() * Math.PI * 2, a: Math.random() * .5 + .35 });
    var visible = true;
    document.addEventListener('visibilitychange', function () { visible = !document.hidden; if (visible) requestAnimationFrame(boucle); });
    function boucle() {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      for (var q = 0; q < flocons.length; q++) {
        var f = flocons[q];
        f.y += f.v; f.o += .01; f.x += Math.sin(f.o) * .35;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
        ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')'; ctx.fill();
      }
      requestAnimationFrame(boucle);
    }
    requestAnimationFrame(boucle);
  });
})();
