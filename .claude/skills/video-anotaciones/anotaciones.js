// Elementos gráficos para señalar en video. Todo es función del tiempo t (segundos):
// el mismo t siempre da el mismo cuadro, por eso se puede renderizar en paralelo.
// Cada elemento: Anota.<tipo>(capa, {ini, fin, ...}) y luego Anota.render(t).
(() => {
  const NS = 'http://www.w3.org/2000/svg', items = [];
  const cl = x => Math.max(0, Math.min(1, x));
  const out = x => 1 - (1 - cl(x)) ** 4;
  const inn = x => cl(x) ** 3;
  const io = x => { x = cl(x); return x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; };
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
  const COLOR = '#f2a81d';
  // visibilidad: aparece de golpe en ini y se desvanece antes de fin
  const vis = (o, t, s = .3) => t < o.ini || t > o.fin ? 0 : 1 - cl((t - (o.fin - s)) / s);
  const add = (o, f) => (items.push(t => f(t, t - o.ini)), o);

  window.Anota = {
    out, inn, io, cl,
    render(t) { items.forEach(f => f(t)); },

    // Flecha que se alarga siguiendo una curva. d: path SVG, dur: segundos de crecimiento
    flecha(c, o) {
      const g = el('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, c), w = o.grosor || 12;
      const mk = (col, ww) => [el('path', { d: o.d, stroke: col, 'stroke-width': ww }, g), el('path', { stroke: col, 'stroke-width': ww }, g)];
      const cs = [mk('#fff', w + 10), mk(o.color || COLOR, w)], L = cs[0][0].getTotalLength(), h = w * 3;
      add(o, (t, s) => {
        g.style.opacity = vis(o, t); const p = io(s / (o.dur || .8)) * L; if (p < 2) { g.style.opacity = 0; return; }
        const a = cs[0][0].getPointAtLength(p), b = cs[0][0].getPointAtLength(Math.max(0, p - 14)), an = Math.atan2(a.y - b.y, a.x - b.x);
        const k = x => `${a.x - h * Math.cos(an + x)} ${a.y - h * Math.sin(an + x)}`;
        cs.forEach(([x, y]) => { x.setAttribute('stroke-dasharray', `${p} ${L + 9}`); y.setAttribute('d', `M${k(.6)} L${a.x} ${a.y} L${k(-.6)}`); });
      });
    },

    // Flecha que viene desde la cámara, rebota señalando (x,y) y se aleja. ang: hacia dónde apunta, en grados
    flechaZoom(c, o) {
      const g = el('g', {}, c), e = o.escala || 1;
      el('path', { d: 'M0 0 L-78 -66 L-78 -28 L-190 -28 L-190 28 L-78 28 L-78 66 Z', fill: o.color || COLOR, stroke: '#fff', 'stroke-width': 9, 'stroke-linejoin': 'round' }, g);
      const ang = o.ang || 0, r = ang * Math.PI / 180;
      add(o, (t, s) => {
        if (t < o.ini || t > o.fin) { g.style.opacity = 0; return; }
        const a = out(s / .6), z = inn((t - (o.fin - .5)) / .5), reb = s > .6 ? Math.abs(Math.sin((s - .6) * Math.PI / .55)) * (1 - z) : 0;
        const esc = e * (1 + 6 * (1 - a) + .1 * reb) * (1 - .92 * z), d = 14 + 34 * reb + 420 * (1 - a);
        g.style.opacity = cl(s / .15) * (1 - z * z); g.style.filter = a < .97 ? `blur(${(1 - a) * 14}px)` : 'none';
        g.setAttribute('transform', `translate(${o.x - d * Math.cos(r)} ${o.y - d * Math.sin(r)}) rotate(${ang}) scale(${esc})`);
      });
    },

    // Círculo a mano alzada alrededor de (x,y)
    circulo(c, o) {
      const pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80, a = -2.2 + u * 7.1, k = 1 + .07 * u + .025 * Math.sin(a * 2.3); pts.push(`${o.x + o.rx * k * Math.cos(a)} ${o.y + o.ry * k * Math.sin(a)}`); }
      const p = el('path', { d: 'M' + pts.join(' L'), fill: 'none', stroke: o.color || COLOR, 'stroke-width': o.grosor || 9, 'stroke-linecap': 'round', pathLength: 1 }, c);
      add(o, (t, s) => { p.style.opacity = vis(o, t); p.setAttribute('stroke-dasharray', `${io(s / (o.dur || .8))} 2`); });
    },

    // Subrayado de (x,y) con ancho w
    subrayado(c, o) {
      const p = el('path', { d: `M${o.x} ${o.y} q${o.w * .5} -12 ${o.w} 0`, fill: 'none', stroke: o.color || COLOR, 'stroke-width': o.grosor || 9, 'stroke-linecap': 'round', pathLength: 1 }, c);
      add(o, (t, s) => { p.style.opacity = vis(o, t); p.setAttribute('stroke-dasharray', `${io(s / (o.dur || .4))} 2`); });
    },

    // Foco: oscurece todo menos el rectángulo
    foco(c, o) {
      const p = el('path', { fill: '#06110e', 'fill-rule': 'evenodd' }, c), b = el('rect', { fill: 'none', stroke: o.color || COLOR, 'stroke-width': 6, rx: o.r || 24 }, c);
      add(o, (t, s) => {
        const a = out(s / .6), v = vis(o, t), m = 260 * (1 - a), x = o.x - m, y = o.y - m, w = o.w + 2 * m, h = o.h + 2 * m, r = o.r || 24;
        p.setAttribute('d', `M-3000 -3000H6000V6000H-3000Z M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}Z`);
        for (const [k, q] of Object.entries({ x, y, width: w, height: h })) b.setAttribute(k, q);
        p.style.opacity = .74 * a * v; b.style.opacity = a * v;
      });
    },

    // Toque de dedo con onda
    toque(c, o) {
      const f = el('circle', { cx: o.x, cy: o.y, fill: o.color || COLOR }, c), w = [0, 1].map(() => el('circle', { cx: o.x, cy: o.y, fill: 'none', stroke: o.color || COLOR, 'stroke-width': 7 }, c));
      add(o, (t, s) => {
        f.setAttribute('r', 34 * out(s / .3) * (s > .3 && s < .5 ? .72 : 1)); f.style.opacity = .85 * vis(o, t);
        w.forEach((e, i) => { const u = (s - .35 - i * .18) / .7; e.setAttribute('r', 34 + 100 * out(u)); e.style.opacity = u > 0 && u < 1 ? 1 - u : 0; });
      });
    },

    // Etiqueta con texto. (x,y) = esquina superior izquierda. capa: elemento HTML
    etiqueta(c, o) {
      const d = document.createElement('div'); d.className = 'etiqueta'; d.textContent = o.texto; d.style.left = o.x + 'px'; d.style.top = o.y + 'px'; if (o.w) d.style.width = o.w + 'px'; c.appendChild(d);
      add(o, (t, s) => { const a = out(s / .45); d.style.opacity = a * vis(o, t); d.style.transform = `translateY(${(1 - a) * 24}px)`; });
    },

    // Cámara: acerca `nodo` al punto (x,y) entre ini y fin
    camara(nodo, tomas) {
      add({ ini: 0 }, t => {
        let z = 1, x = 0, y = 0;
        tomas.forEach(o => { const k = io((t - o.ini) / .8) * (1 - io((t - (o.fin - .7)) / .7)); if (k > 0) { z = 1 + (o.zoom - 1) * k; x = (o.cx - o.x * o.zoom) * k; y = (o.cy - o.y * o.zoom) * k; } });
        nodo.style.transformOrigin = '0 0'; nodo.style.transform = `translate(${x}px,${y}px) scale(${z})`;
      });
    },

    // Subtítulos palabra por palabra. frases: [[{p:'palabra', t:segundo}, ...], ...]
    subtitulos(nodo, frases) {
      add({ ini: 0 }, t => {
        const f = frases.filter(q => t >= q[0].t - .1).pop(); nodo.textContent = ''; if (!f || t > f[f.length - 1].t + 1.1) return;
        f.forEach((w, i) => { const s = document.createElement('span'), sig = f[i + 1]; s.textContent = w.p + ' '; s.className = t >= w.t && (!sig || t < sig.t) ? 'activa' : ''; nodo.appendChild(s); });
      });
    },
  };
})();
