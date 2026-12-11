(() => {
  const $ = (selector) => document.querySelector(selector);
  const canvas = $('#orbit-canvas');
  const message = $('#orbit-message');
  const toastBox = $('#orbit-toast');
  const laneX = [-2.15, 0, 2.15];
  const gates = [];
  let gl, shaderProgram, sphereMesh, ringMesh, floorMesh, observer;
  let score = 0, best = Number(localStorage.getItem('chemistry-orbit-best') || 0);
  let lives = 3, lane = 1, orbX = 0, speed = 6.5, playing = false, finished = false, hasStarted = false;
  let lastTime = performance.now(), generation = 0, toastTimer;
  $('#orbit-best').textContent = String(best).padStart(4, '0');

  function showToast(text) {
    toastBox.textContent = text;
    toastBox.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.remove('show'), 1500);
  }
  function hud() {
    const padded = String(score).padStart(4, '0');
    $('#orbit-score').textContent = padded;
    $('#orbit-stage-score').textContent = padded;
    $('#orbit-best').textContent = String(best).padStart(4, '0');
    $('#orbit-lives').innerHTML = [0, 1, 2].map(i => `<span style="color:${i < lives ? '#6edccb' : '#5a6077'}">●</span>`).join(' ');
    if (finished) message.textContent = 'Ойын аяқталды · Қайта бастау батырмасын бас';
    else message.textContent = playing ? 'ОЙЫН ЖҮРІП ЖАТЫР' : 'Бастауға дайынсың ба?';
    $('#orbit-pause').textContent = playing ? 'Ⅱ  Үзіліс' : hasStarted ? '▶  Жалғастыру' : 'Ⅱ  Үзіліс';
    $('#orbit-pause').disabled = !hasStarted || finished;
  }
  function chooseLane(previous) {
    let next = Math.floor(Math.random() * 3);
    if (next === previous) next = (next + 1 + Math.floor(Math.random() * 2)) % 3;
    return next;
  }
  function moveLane(direction) { lane = Math.max(0, Math.min(2, lane + direction)); }
  function resetRun() {
    score = 0; lives = 3; speed = 6.5; lane = 1; orbX = 0; finished = false; gates.length = 0;
    for (let i = 0; i < 5; i++) gates.push({ z: -12 - i * 11.5, lane: chooseLane(i ? gates[i - 1].lane : 1) });
    hud();
    startRun();
  }
  function startRun() {
    if (finished) { resetRun(); return; }
    playing = true; finished = false; hasStarted = true; lastTime = performance.now(); hud(); canvas.focus({ preventScroll: true });
  }
  function pauseRun() {
    if (finished || !hasStarted) return;
    playing = !playing;
    if (!playing) showToast('Ойын уақытша тоқтады');
    lastTime = performance.now(); hud();
  }

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  }
  function mesh(vertices, indices, mode = gl.TRIANGLES) {
    const vertexBuffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    let indexBuffer = null, count = vertices.length / 6;
    if (indices) {
      indexBuffer = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW); count = indices.length;
    }
    return { vertexBuffer, indexBuffer, count, mode };
  }
  function makeSphere(rows = 18, cols = 24) {
    const v = [], ix = [];
    for (let r = 0; r <= rows; r++) {
      const p = r * Math.PI / rows;
      for (let c = 0; c <= cols; c++) {
        const q = c * 2 * Math.PI / cols, x = Math.sin(p) * Math.cos(q), y = Math.cos(p), z = Math.sin(p) * Math.sin(q);
        v.push(x, y, z, x, y, z);
      }
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c, b = a + cols + 1; ix.push(a, b, a + 1, b, b + 1, a + 1);
    }
    return mesh(v, ix);
  }
  function makeRing(major = .73, minor = .034, rows = 48, sides = 8) {
    const v = [], ix = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= sides; j++) {
      const u = i * 2 * Math.PI / rows, w = j * 2 * Math.PI / sides;
      const cu = Math.cos(u), su = Math.sin(u), cv = Math.cos(w), sv = Math.sin(w);
      v.push((major + minor * cv) * cu, (major + minor * cv) * su, minor * sv, cv * cu, cv * su, sv);
    }
    for (let i = 0; i < rows; i++) for (let j = 0; j < sides; j++) {
      const a = i * (sides + 1) + j, b = a + sides + 1; ix.push(a, b, a + 1, b, b + 1, a + 1);
    }
    return mesh(v, ix);
  }
  function makeFloor() {
    const v = [];
    for (const x of [-3.35, -2.15, 0, 2.15, 3.35]) v.push(x, -.9, 2, 0, 1, 0, x, -.9, -43, 0, 1, 0);
    for (let z = 2; z >= -43; z -= 2.7) v.push(-3.35, -.9, z, 0, 1, 0, 3.35, -.9, z, 0, 1, 0);
    return mesh(v, null, gl.LINES);
  }
  const ident = () => new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  function mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  }
  function translate(x, y, z) { const m = ident(); m[12] = x; m[13] = y; m[14] = z; return m; }
  function scale(x, y = x, z = x) { const m = ident(); m[0] = x; m[5] = y; m[10] = z; return m; }
  function rotateX(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]); }
  function rotateY(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]); }
  function perspective(f, aspect, near, far) { const t = 1 / Math.tan(f / 2), d = 1 / (near - far), m = new Float32Array(16); m[0] = t / aspect; m[5] = t; m[10] = (far + near) * d; m[11] = -1; m[14] = 2 * far * near * d; return m; }
  function lookAt(e, c, up) {
    let zx = e[0]-c[0], zy = e[1]-c[1], zz = e[2]-c[2], l = Math.hypot(zx,zy,zz); zx/=l; zy/=l; zz/=l;
    let xx = up[1]*zz-up[2]*zy, xy = up[2]*zx-up[0]*zz, xz = up[0]*zy-up[1]*zx; l = Math.hypot(xx,xy,xz); xx/=l; xy/=l; xz/=l;
    const yx = zy*xz-zz*xy, yy = zz*xx-zx*xz, yz = zx*xy-zy*xx;
    return new Float32Array([xx,yx,zx,0,xy,yy,zy,0,xz,yz,zz,0,-(xx*e[0]+xy*e[1]+xz*e[2]),-(yx*e[0]+yy*e[1]+yz*e[2]),-(zx*e[0]+zy*e[1]+zz*e[2]),1]);
  }
  function draw(item, model, vp, color) {
    gl.bindBuffer(gl.ARRAY_BUFFER, item.vertexBuffer);
    gl.enableVertexAttribArray(shaderProgram.position); gl.vertexAttribPointer(shaderProgram.position, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(shaderProgram.normal); gl.vertexAttribPointer(shaderProgram.normal, 3, gl.FLOAT, false, 24, 12);
    if (item.indexBuffer) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, item.indexBuffer);
    gl.uniformMatrix4fv(shaderProgram.model, false, model); gl.uniformMatrix4fv(shaderProgram.mvp, false, mul(vp, model)); gl.uniform3fv(shaderProgram.color, color);
    if (item.indexBuffer) gl.drawElements(item.mode, item.count, gl.UNSIGNED_SHORT, 0); else gl.drawArrays(item.mode, 0, item.count);
  }
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6), w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  }
  function init() {
    if (observer) observer.disconnect();
    const current = ++generation;
    try {
      gl = canvas.getContext('webgl', { antialias: true, alpha: true, powerPreference: 'low-power' });
      if (!gl) throw new Error('WebGL is unavailable');
      const vs = 'attribute vec3 aPosition;attribute vec3 aNormal;uniform mat4 uMVP;uniform mat4 uModel;uniform vec3 uColor;varying vec3 vColor;varying float vLight;void main(){vec3 n=normalize(mat3(uModel)*aNormal);vLight=.42+.58*max(dot(n,normalize(vec3(-.45,.8,.65))),0.0);vColor=uColor;gl_Position=uMVP*vec4(aPosition,1.0);}';
      const fs = 'precision mediump float;varying vec3 vColor;varying float vLight;void main(){gl_FragColor=vec4(vColor*(.54+.46*vLight),1.0);}';
      shaderProgram = gl.createProgram(); gl.attachShader(shaderProgram, compile(gl.VERTEX_SHADER, vs)); gl.attachShader(shaderProgram, compile(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(shaderProgram);
      if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(shaderProgram));
      gl.useProgram(shaderProgram);
      shaderProgram.position = gl.getAttribLocation(shaderProgram, 'aPosition'); shaderProgram.normal = gl.getAttribLocation(shaderProgram, 'aNormal');
      shaderProgram.mvp = gl.getUniformLocation(shaderProgram, 'uMVP'); shaderProgram.model = gl.getUniformLocation(shaderProgram, 'uModel'); shaderProgram.color = gl.getUniformLocation(shaderProgram, 'uColor');
      sphereMesh = makeSphere(); ringMesh = makeRing(); floorMesh = makeFloor();
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      observer = new ResizeObserver(resize); observer.observe(canvas); resize(); requestAnimationFrame(t => frame(t, current));
    } catch (error) { $('#orbit-error').hidden = false; $('#orbit-start').disabled = true; console.warn('3D scene unavailable:', error.message); }
  }
  function frame(now, current) {
    if (current !== generation) return;
    requestAnimationFrame(t => frame(t, current));
    const dt = Math.min((now - lastTime) / 1000, .05); lastTime = now;
    if (playing && !finished) {
      orbX += (laneX[lane] - orbX) * Math.min(1, dt * 9);
      for (const gate of gates) gate.z += speed * dt;
      while (gates.length && gates[0].z > .15) {
        const passed = gates.shift();
        if (Math.abs(orbX - laneX[passed.lane]) < .72) {
          score += 100; speed = Math.min(12.5, 6.5 + Math.floor(score / 300) * .42);
          if (score > best) { best = score; localStorage.setItem('chemistry-orbit-best', String(best)); showToast('Жаңа жеке рекорд!'); }
          else showToast('Жақсы өтті  +100');
        } else {
          lives--; showToast('Сақинадан өтпедің — бір қалқан азайды');
          if (lives <= 0) { finished = true; playing = false; }
        }
        const lastZ = gates.length ? gates[gates.length - 1].z : passed.z;
        gates.push({ z: lastZ - 11.5, lane: chooseLane(passed.lane) }); hud();
      }
    }
    resize(); gl.clearColor(.018, .028, .067, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const vp = mul(perspective(.9, canvas.width / canvas.height, .1, 90), lookAt([0, 3.2, 8.5], [0, -.05, -8], [0, 1, 0]));
    draw(floorMesh, ident(), vp, [.17, .23, .39]);
    for (const gate of gates) {
      const base = translate(laneX[gate.lane], 0, gate.z);
      draw(ringMesh, mul(base, mul(rotateY(Math.sin(now * .0006 + gate.z) * .06), rotateX(.07))), vp, [.55, .42, .94]);
      draw(sphereMesh, mul(translate(laneX[gate.lane], .7, gate.z), scale(.055)), vp, [.98, .78, .46]);
    }
    draw(sphereMesh, mul(translate(orbX, -.05, 0), mul(rotateY(now * .0006), mul(rotateX(now * .0004), scale(.35)))), vp, [.47, .7, 1]);
    draw(ringMesh, mul(translate(orbX, -.05, 0), mul(rotateY(now * .0003), scale(.52))), vp, [.45, .72, 1]);
  }

  $('#orbit-start').addEventListener('click', startRun);
  $('#orbit-pause').addEventListener('click', pauseRun);
  $('#orbit-reset').addEventListener('click', resetRun);
  $('#orbit-left').addEventListener('click', () => moveLane(-1));
  $('#orbit-right').addEventListener('click', () => moveLane(1));
  document.addEventListener('keydown', event => {
    if (['ArrowLeft','ArrowRight','a','A','d','D',' '].includes(event.key) && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) event.preventDefault();
    if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') moveLane(-1);
    if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') moveLane(1);
    if (event.key === ' ') pauseRun();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pauseRun(); });
  for (let i = 0; i < 5; i++) gates.push({ z: -12 - i * 11.5, lane: chooseLane(i ? gates[i - 1].lane : 1) });
  hud(); init();
})();
