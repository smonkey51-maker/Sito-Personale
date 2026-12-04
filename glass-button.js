// Bottoni principali di vetro liquido: uno shader WebGL2 per bottone, con forma e profondità
// proporzionate alla sua altezza. Il vetro è trasparente e dietro ha il fondo della pagina.
// Senza WebGL2, se la scheda grafica si resetta o se il sistema chiede meno
// trasparenza, resta il bottone pieno di prima. Si disegna solo quando
// qualcosa cambia (misure, hover, puntatore sopra il bottone), mai in ciclo.
(function () {
  // Tutti i link di testo, email comprese, tranne le tessere delle foto.
  var SEL = 'a.cta-button, button.cta-button, .home-text-link, .home-collab-text a, .home-email a, .footer-note a, .page-back, .page-block-body a, .nf-contact, .contact-note a, .contact-alt a, .nt-sources a';

  var VS = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;\n' +
    'uniform sampler2D bg; uniform vec2 box, tex; uniform float mar, r, bevel, thick, ior, disp, frost, veil; uniform vec2 lp;\n' +
    'out vec4 o;\n' +
    'float sd(vec2 p){vec2 q=abs(p)-box*.5+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}\n' +
    'vec3 tap(vec2 px,float lod){vec2 s=exp2(lod)/tex;vec2 uv=px/tex;\n' +
    ' return .25*(textureLod(bg,uv+vec2(.5,.5)*s,lod).rgb+textureLod(bg,uv+vec2(-.5,.5)*s,lod).rgb+textureLod(bg,uv+vec2(.5,-.5)*s,lod).rgb+textureLod(bg,uv+vec2(-.5,-.5)*s,lod).rgb);}\n' +
    'void main(){\n' +
    ' vec2 fc=gl_FragCoord.xy; vec2 p=fc-box*.5;\n' +
    ' float d=sd(p);\n' +
    ' vec2 e=vec2(1.,0.);\n' +
    ' vec2 g=vec2(sd(p+e.xy)-sd(p-e.xy),sd(p+e.yx)-sd(p-e.yx));\n' +
    ' g/=max(length(g),1e-4);\n' +
    ' float u=1.-clamp(-d/bevel,0.,1.);\n' +
    ' float slope=min(u/sqrt(max(1.-u*u,1e-4)),8.);\n' +
    ' vec3 n=normalize(vec3(g*slope,1.));\n' +
    ' vec3 iors=vec3(ior-disp,ior,ior+disp); vec3 col;\n' +
    ' for(int i=0;i<3;i++){vec3 rf=refract(vec3(0.,0.,-1.),n,1./iors[i]);\n' +
    '  vec2 off=rf.xy/max(-rf.z,.2)*thick; col[i]=tap(fc+vec2(mar)+off,frost)[i];}\n' +
    ' float L=dot(col,vec3(.2126,.7152,.0722));\n' +
    ' col=mix(vec3(L),col,1.35); col=mix(col,vec3(1.),veil);\n' +
    ' float F0=pow((ior-1.)/(ior+1.),2.); float F=F0+(1.-F0)*pow(1.-n.z,5.);\n' +
    ' col+=F*.85;\n' +
    ' float band=pow(u,7.); float f=dot(g,lp);\n' +
    ' col+=band*(max(f,0.)*.6+max(-f,0.)*.22);\n' +
    ' vec3 H=normalize(normalize(vec3(lp*.86,.9))+vec3(0.,0.,1.));\n' +
    ' col+=pow(max(dot(n,H),0.),80.)*.8;\n' +
    ' float cov=clamp(.5-d,0.,1.);\n' +
    ' o=vec4(clamp(col,0.,1.)*cov,cov);\n' +
    '}';

  function cssColor(el, prop) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(getComputedStyle(el)[prop]);
    return m ? { c: 'rgb(' + m[1] + ',' + m[2] + ',' + m[3] + ')', a: m[4] === undefined ? 1 : +m[4] } : null;
  }
  function pageBg(el) {
    for (var n = el.parentElement; n; n = n.parentElement) {
      var c = cssColor(n, 'backgroundColor');
      if (c && c.a > 0.5) return c.c;
    }
    return 'rgb(14,14,15)';
  }
  // Un solo contesto WebGL per tutti i bottoni: i browser ne concedono pochi per pagina.
  var cv, gl, prog, U, lostAll = false, sharedTried = false, epoch = 0, redraws = [];
  function shared() {
    if (lostAll) return false;
    if (sharedTried) return !!gl;
    sharedTried = true;
    cv = document.createElement('canvas');
    gl = cv.getContext('webgl2', { antialias: false });
    if (!gl) return false;
    function sh(t, s) {
      var x = gl.createShader(t);
      gl.shaderSource(x, s);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('shader');
      return x;
    }
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; return false; }
    } catch (e) { gl = null; return false; }
    gl.useProgram(prog);
    gl.bindVertexArray(gl.createVertexArray());
    U = {};
    ['bg', 'box', 'tex', 'mar', 'r', 'bevel', 'thick', 'ior', 'disp', 'frost', 'veil', 'lp'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    // Scheda grafica resettata (succede sui telefoni con la scheda in background): le immagini già
    // disegnate restano, si smette di ridisegnare. Al ritorno si crea un contesto nuovo e si ridisegna tutto,
    // così nessun bottone resta arancione di ripiego.
    cv.addEventListener('webglcontextlost', function (ev) {
      ev.preventDefault();
      lostAll = true;
    });
    cv.addEventListener('webglcontextrestored', function () {
      lostAll = false; sharedTried = false; gl = null; epoch++;
      if (shared()) { scan(); redraws.forEach(function (f) { f(); }); }
    });
    return true;
  }
  // Bottoni uguali (stessa misura, stesso fondo, stessa luce) condividono la stessa immagine.
  var cache = {};
  function glassBack(rgb) {
    var m = /(\d+),\s*(\d+),\s*(\d+)/.exec(rgb);
    if (!m || (+m[1] * 299 + +m[2] * 587 + +m[3] * 114) / 1000 < 140) return rgb;
    return 'rgb(' + Math.round(m[1] * 0.86) + ',' + Math.round(m[2] * 0.86) + ',' + Math.round(m[3] * 0.86) + ')';
  }
  function setup(btn) {
    if (btn.classList.contains('cta-glass') || btn.classList.contains('ig-tile')) return;
    if (window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
    if (!shared()) return;
    var tex = null, texEpoch = -1;
    var src = document.createElement('canvas');
    var hovered = false;
    var LX = -0.6, LY = 0.8, lx = LX, ly = LY, w = 0, h = 0, raf = 0;

    // Il vetro è lo sfondo del bottone, non un figlio: cambiando lingua il testo viene riscritto
    // e un figlio sparirebbe, lo sfondo resta.
    btn.classList.add('cta-glass');

    function draw() {
      if (lostAll || !shared()) return;
      if (texEpoch !== epoch) { tex = gl.createTexture(); texEpoch = epoch; }
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.round(btn.offsetWidth * dpr); h = Math.round(btn.offsetHeight * dpr);
      if (!w || !h) return;
      var mar = Math.round(h * 0.6), tw = w + 2 * mar, th = h + 2 * mar;

      // Dietro al vetro: il fondo della pagina. Il vetro è trasparente, senza colore proprio.
      src.width = tw; src.height = th;
      var x = src.getContext('2d');
      // Sul fondo chiaro il vetro trasparente non si vedrebbe: dietro ha un tono più scuro del fondo.
      x.fillStyle = glassBack(pageBg(btn)); x.fillRect(0, 0, tw, th);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      render();
    }

    // Solo la luce: lo sfondo è già caricato, si ridisegna il vetro.
    function render() {
      if (lostAll || !w || !h) return;
      var mar = Math.round(h * 0.6), tw = w + 2 * mar, th = h + 2 * mar;
      cv.width = w; cv.height = h;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      var key = w + 'x' + h + '|' + epoch + '|' + (hovered ? 1 : 0) + '|' + lx + ',' + ly + '|' + pageBg(btn);
      if (cache[key]) { btn.style.backgroundImage = cache[key]; btn.classList.add('is-glass'); return; }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1i(U.bg, 0);
      gl.uniform2f(U.box, w, h);
      gl.uniform2f(U.tex, tw, th);
      gl.uniform1f(U.mar, mar);
      gl.uniform1f(U.r, h / 2);          // forma a pillola, sempre proporzionata al bottone
      gl.uniform1f(U.bevel, h * 0.32);
      gl.uniform1f(U.thick, h * 0.55);
      gl.uniform1f(U.ior, 1.5);
      gl.uniform1f(U.disp, 0.035);
      gl.uniform1f(U.frost, 0.6);
      gl.uniform1f(U.veil, hovered ? 0.2 : 0.12);
      gl.uniform2f(U.lp, lx, ly);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      btn.style.backgroundImage = cache[key] = 'url(' + cv.toDataURL('image/png') + ')';
      btn.classList.add('is-glass');
    }

    if (window.ResizeObserver) new ResizeObserver(draw).observe(btn);
    window.addEventListener('resize', draw);
    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      btn.addEventListener('pointerenter', function () { hovered = true; render(); });
      btn.addEventListener('pointerleave', function () { hovered = false; lx = LX; ly = LY; render(); });
      // La luce viene da dove sta il puntatore: il riflesso si sposta sul bordo più vicino.
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        btn.addEventListener('pointermove', function (ev) {
          var b = btn.getBoundingClientRect();
          var dx = (ev.clientX - (b.left + b.width / 2)) / (b.width / 2);
          var dy = -(ev.clientY - (b.top + b.height / 2)) / (b.height / 2);
          var l = Math.hypot(dx, dy);
          if (l < 0.05) return;
          var qx = Math.round(dx / l * 4) / 4, qy = Math.round(dy / l * 4) / 4;
          if (qx === lx && qy === ly) return;
          lx = qx; ly = qy;
          if (!raf) raf = requestAnimationFrame(function () { raf = 0; render(); });
        });
      }
    }
    redraws.push(draw);
    draw();
  }

  // Solo il bottone principale si disegna subito; gli altri quando si avvicinano allo schermo, a tempo libero.
  var io = window.IntersectionObserver ? new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var run = function () { setup(e.target); };
      if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 600 }); else setTimeout(run, 0);
    });
  }, { rootMargin: '400px 0px' }) : null;
  function scan() {
    document.querySelectorAll(SEL).forEach(function (b) {
      if (b.classList.contains('cta-glass') || b.__glassQueued) return;
      if (!io || b.classList.contains('cta-button')) { setup(b); return; }
      b.__glassQueued = true;
      io.observe(b);
    });
  }
  scan();
  // La home riscrive l'introduzione al cambio di lingua: i bottoni nuovi si agganciano da soli.
  if (window.MutationObserver) {
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) if (list[i].addedNodes.length) { scan(); return; }
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
