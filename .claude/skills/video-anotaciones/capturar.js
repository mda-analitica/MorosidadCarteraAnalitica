// Uso: node capturar.js <pagina.html> <carpeta_cuadros> <segundos> [ancho=1080] [alto=1350] [fps=30]
// La página debe definir render(t). Reparte los cuadros entre 4 navegadores.
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
(async () => {
  const [html, dir, seg, w = 1080, h = 1350, fps = 30] = process.argv.slice(2), n = Math.round(seg * fps), k = 4;
  fs.mkdirSync(dir, { recursive: true });
  await Promise.all([...Array(k).keys()].map(async j => {
    const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +w, height: +h } });
    p.on('pageerror', e => { console.error(e.message); process.exit(1); });
    await p.goto('file://' + path.resolve(html)); await p.evaluate(() => document.fonts.ready);
    for (let i = Math.floor(j * n / k); i < Math.floor((j + 1) * n / k); i++) {
      await p.evaluate(t => render(t), i / fps);
      await p.screenshot({ path: `${dir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 });
    }
    await b.close();
  }));
  console.log(n, 'cuadros');
})();
