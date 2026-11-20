// The masthead is decorative. All portfolio content lives in the HTML.
(() => {
  const canvas = document.querySelector(".matrix");
  const toggle = document.querySelector(".matrix-toggle");
  const ctx = canvas?.getContext("2d");
  if (!ctx || !toggle) return;

  const alphabet = "0123456789ABCDEF<>:+=/ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎ";
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const cellWidth = 16;
  const cellHeight = 17;
  let columns = [];
  let rows = 0;
  let timer;
  let visible = false;
  let paused = motion.matches;

  function makeColumn() {
    const length = 7 + Math.floor(Math.random() * 14);
    const cycle = rows + length + Math.floor(Math.random() * 8);
    return {
      length, cycle,
      head: Math.random() * cycle,
      speed: 0.22 + Math.random() * 0.48,
      brightness: 0.45 + Math.random() * 0.55,
      glyphs: Array.from({ length: cycle }, () => alphabet[Math.floor(Math.random() * alphabet.length)])
    };
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    columns.forEach((column, x) => {
      const head = Math.floor(column.head);
      for (let offset = 0; offset < column.length; offset++) {
        const row = head - offset;
        if (row < 0 || row >= rows) continue;
        ctx.fillStyle = offset === 0 ? "#c8fff2" : "#76c8b4";
        ctx.globalAlpha = column.brightness * (1 - offset / column.length) ** 1.5;
        ctx.fillText(column.glyphs[row], x * cellWidth, row * cellHeight);
      }
    });
    ctx.globalAlpha = 1;
  }

  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.font = '14px ui-monospace, Menlo, monospace';
    ctx.textBaseline = "top";
    rows = Math.ceil(canvas.clientHeight / cellHeight);
    columns = Array.from({length: Math.ceil(canvas.clientWidth / cellWidth)}, makeColumn);
    draw();
  }

  function updatePlayback() {
    clearInterval(timer);
    toggle.classList.toggle("paused", paused);
    toggle.setAttribute("aria-label", paused ? "Play falling text" : "Pause falling text");
    if (paused || !visible || document.hidden) return;
    timer = setInterval(() => {
      for (const column of columns) {
        column.head = (column.head + column.speed) % column.cycle;
      }
      draw();
    }, 75);
  }

  resize();
  toggle.hidden = false;
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(canvas);
  document.addEventListener("visibilitychange", updatePlayback);
  motion.addEventListener("change", event => {
    paused = event.matches;
    updatePlayback();
  });
  toggle.addEventListener("click", () => {
    paused = !paused;
    updatePlayback();
  });
})();
