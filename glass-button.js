// Bottoni principali di vetro liquido: uno shader WebGL2 per bottone, con forma e profondità
// proporzionate alla sua altezza. Dietro il vetro c'è il bottone pieno su fondo piatto, ed è lì
// che la luce si piega ai bordi. Senza WebGL2 resta il bottone normale. Si disegna solo quando
// qualcosa cambia (misure, hover), mai in ciclo.
(function () {
  var buttons = document.querySelectorAll('a.cta-button, button.cta-button');
  if (!buttons.length) return;

  var VS = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;\n' +
    'uniform sampler2D bg; uniform vec2 box, tex; uniform float mar, r, bevel, thick, ior, disp, frost;\n' +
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
    ' col=mix(vec3(L),col,1.25); col=mix(col,vec3(1.),.05);\n' +
    ' float F0=pow((ior-1.)/(ior+1.),2.); float F=F0+(1.-F0)*pow(1.-n.z,5.);\n' +
    ' col+=F*.7;\n' +
    ' float band=pow(u,7.); float f=dot(g,normalize(vec2(-.6,.8)));\n' +
    ' col+=band*(max(f,0.)*.55+max(-f,0.)*.2);\n' +
    ' vec3 H=normalize(normalize(vec3(-.5,.7,.9))+vec3(0.,0.,1.));\n' +
    ' col+=pow(max(dot(n,H),0.),80.)*.5;\n' +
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
  function token(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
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
    ['bg', 'box', 'tex', 'mar', 'r', 'bevel', 'thick', 'ior', 'disp', 'frost'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    var tex = gl.createTexture();
    var src = document.createElement('canvas');
    var hovered = false;

    cv.setAttribute('aria-hidden', 'true');
    btn.classList.add('cta-glass');
    btn.insertBefore(cv, btn.firstChild);

    function draw() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.round(btn.offsetWidth * dpr), h = Math.round(btn.offsetHeight * dpr);
      if (!w || !h) return;
      var mar = Math.round(h * 0.6), tw = w + 2 * mar, th = h + 2 * mar;
      cv.width = w; cv.height = h;

      // Dietro al vetro: fondo della pagina e bottone pieno, un po' più piccolo della lente.
      src.width = tw; src.height = th;
      var x = src.getContext('2d');
      x.fillStyle = pageBg(btn); x.fillRect(0, 0, tw, th);
      var inset = h * 0.1;
      x.fillStyle = hovered ? token('--accent-hover', '#FF5C4A') : token('--accent', '#F9311C');
      x.beginPath();
      x.roundRect(mar + inset, mar + inset, w - 2 * inset, h - 2 * inset, (h - 2 * inset) / 2);
      x.fill();

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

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
