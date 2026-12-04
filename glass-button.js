// Bottone principale con bordo di vetro: un piccolo shader disegna sfondo, luce sul bordo e riflesso.
// Se WebGL2 non c'è, il bottone resta quello normale. Si disegna solo quando cambia qualcosa.
(function () {
  var buttons = document.querySelectorAll('.page-cta a.cta-button');
  if (!buttons.length) return;

  var VS = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;\n' +
    'uniform vec2 half_; uniform float r, k; uniform vec3 base; out vec4 o;\n' +
    'float sd(vec2 p){vec2 q=abs(p)-half_+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}\n' +
    'void main(){\n' +
    ' vec2 p=gl_FragCoord.xy-half_;\n' +
    ' float d=sd(p);\n' +
    ' vec2 e=vec2(1.,0.);\n' +
    ' vec2 g=vec2(sd(p+e.xy)-sd(p-e.xy),sd(p+e.yx)-sd(p-e.yx));\n' +
    ' g/=max(length(g),1e-4);\n' +
    ' float u=1.-clamp(-d/(11.*k),0.,1.);\n' +
    ' float slope=min(u/sqrt(max(1.-u*u,1e-4)),8.);\n' +
    ' vec3 n=normalize(vec3(g*slope,1.));\n' +
    ' float F=.04+.96*pow(1.-n.z,5.);\n' +
    ' float band=pow(u,6.);\n' +
    ' float f=dot(g,normalize(vec2(-.6,.8)));\n' +
    ' vec3 col=base;\n' +
    ' col*=1.-band*max(-f,0.)*.22;\n' +
    ' col+=F*.45+band*max(f,0.)*.4;\n' +
    ' vec3 H=normalize(normalize(vec3(-.5,.7,.9))+vec3(0.,0.,1.));\n' +
    ' col+=pow(max(dot(n,H),0.),80.)*.3;\n' +
    ' float cov=clamp(.5-d,0.,1.);\n' +
    ' o=vec4(clamp(col,0.,1.)*cov,cov);\n' +
    '}';

  function rgb(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    var m = /^#([0-9a-f]{6})$/i.exec(v);
    if (!m) return fallback;
    var n = parseInt(m[1], 16);
    return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  }

  function setup(btn) {
    var cv = document.createElement('canvas');
    var gl = cv.getContext('webgl2', { antialias: false });
    if (!gl) return;
    function sh(t, s) {
      var x = gl.createShader(t);
      gl.shaderSource(x, s);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('shader');
      return x;
    }
    var prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    } catch (e) { return; }
    gl.useProgram(prog);
    gl.bindVertexArray(gl.createVertexArray());
    var U = {};
    ['half_', 'r', 'k', 'base'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });

    var accent = rgb('--accent', [0.976, 0.192, 0.11]);
    var hover = rgb('--accent-hover', [1, 0.361, 0.29]);
    var hovered = false;

    cv.setAttribute('aria-hidden', 'true');
    btn.classList.add('cta-glass');
    btn.insertBefore(cv, btn.firstChild);

    function draw() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = btn.offsetWidth, h = btn.offsetHeight;
      if (!w || !h) return;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.half_, cv.width / 2, cv.height / 2);
      gl.uniform1f(U.r, 8 * dpr);
      gl.uniform1f(U.k, dpr);
      var c = hovered ? hover : accent;
      gl.uniform3f(U.base, c[0], c[1], c[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      btn.classList.add('is-glass');
    }

    if (window.ResizeObserver) new ResizeObserver(draw).observe(btn);
    window.addEventListener('resize', draw);
    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      btn.addEventListener('pointerenter', function () { hovered = true; draw(); });
      btn.addEventListener('pointerleave', function () { hovered = false; draw(); });
    }
    draw();
  }

  buttons.forEach(setup);
})();
