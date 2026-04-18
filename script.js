const result = document.querySelector('.result')
const humanScore = document.querySelector('#human-score')
const machineScore = document.querySelector('#machine-score')

let humanScoreNumber = 0
let machineScoreNumber = 0

const playHuman = (humanchoise) => {
    playTheGame(humanchoise, playMachine())
}

const playMachine = () => {
    const choises = ['pedra', 'papel', 'tesoura']
    const randomNumber = Math.floor(Math.random() * 3)

    return choises[randomNumber]
}

const playTheGame = (human, machine) => {

    console.log("Humano: " + human + "Maquina: " + machine)

    if (human === machine) {
        result.innerHTML = "Empatou"
    } else if (
        (human === 'papel' && machine === 'pedra') ||
        (human === 'pedra' && machine === 'tesoura') ||
        (human === 'tesoura' && machine === 'papel')
    ) {
        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber
        result.innerHTML = "Você Ganhou"

    } else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = "Você perdeu para o Jarvis"
    }

} 
  
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Particles system
  const particles = [];
  const MAX_P = 320;

  function spawnParticle(cx, cy) {
    const speed = 0.4 + Math.random() * 2.2;
    const angle = (Math.random() * Math.PI * 2);
    const life = 60 + Math.random() * 120;
    const size = 0.5 + Math.random() * 2.5;
    const colorR = Math.random() < 0.5;
    particles.push({
      x: cx + (Math.random() - 0.5) * 40,
      y: cy + (Math.random() - 0.5) * 80,
      vx: Math.sin(angle) * speed * 1.8,
      vy: Math.cos(angle) * speed * 0.4 - speed * 0.3,
      life, maxLife: life, size,
      // color: gold/yellow or red/orange
      r: colorR ? 200 + Math.random() * 55 : 240 + Math.random() * 15,
      g: colorR ? 20 + Math.random() * 60 : 160 + Math.random() * 80,
      b: 0,
      drift: (Math.random() - 0.5) * 0.08
    });
  }

  // Lightning segments - sinuous vertical beam
  let t = 0;
  const SEGS = 80;

  function getLightningPath(W, H, time) {
    const cx = W / 2;
    const points = [];
    for (let i = 0; i <= SEGS; i++) {
      const fy = i / SEGS;
      const y = fy * H;
      // Multiple sine waves for organic look
      const sway =
        Math.sin(fy * 3.1 + time * 0.7) * 18 +
        Math.sin(fy * 7.3 - time * 1.1) * 8 +
        Math.sin(fy * 13 + time * 1.9) * 4;
      points.push({ x: cx + sway, y });
    }
    return points;
  }

  function drawBeam(points, W, H, time) {
    // Outer glow — wide red/orange aura
    for (let pass = 0; pass < 3; pass++) {
      const width = [120, 70, 35][pass];
      const alpha = [0.04, 0.07, 0.12][pass];
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const px = (points[i - 1].x + points[i].x) / 2;
        const py = (points[i - 1].y + points[i].y) / 2;
        ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, px, py);
      }
      ctx.strokeStyle = `rgba(210, 60, 0, ${alpha})`;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    // Mid glow — orange
    for (let pass = 0; pass < 2; pass++) {
      const width = [28, 14][pass];
      const alpha = [0.25, 0.45][pass];
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const px = (points[i - 1].x + points[i].x) / 2;
        const py = (points[i - 1].y + points[i].y) / 2;
        ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, px, py);
      }
      ctx.strokeStyle = `rgba(255, 140, 0, ${alpha})`;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    // Core — bright yellow-white
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const px = (points[i - 1].x + points[i].x) / 2;
      const py = (points[i - 1].y + points[i].y) / 2;
      ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, px, py);
    }
    const pulse = 0.85 + Math.sin(time * 3.7) * 0.15;
    const coreGrad = ctx.createLinearGradient(0, 0, 0, H);
    coreGrad.addColorStop(0, `rgba(255,255,200,${0.9 * pulse})`);
    coreGrad.addColorStop(0.3, `rgba(255,230,50,${0.95 * pulse})`);
    coreGrad.addColorStop(0.6, `rgba(255,200,0,${0.9 * pulse})`);
    coreGrad.addColorStop(1, `rgba(255,160,0,${0.7 * pulse})`);
    ctx.strokeStyle = coreGrad;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Inner white hot core
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const px = (points[i - 1].x + points[i].x) / 2;
      const py = (points[i - 1].y + points[i].y) / 2;
      ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, px, py);
    }
    ctx.strokeStyle = `rgba(255,255,255,${0.75 * pulse})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  function drawParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx += p.drift;
      p.vy += 0.015;
      p.life--;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      const alpha = (p.life / p.maxLife) * 0.9;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${alpha})`;
      ctx.fill();

      // tiny glow around each particle
      if (p.size > 1.2) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.r},${Math.min(p.g + 40, 255)},0,${alpha * 0.2})`;
        ctx.fill();
      }
    }
  }

  // Small branch lightnings occasionally
  const branches = [];
  function spawnBranch(cx, cy) {
    if (Math.random() > 0.02) return;
    const len = 3 + Math.floor(Math.random() * 7);
    const dir = Math.random() < 0.5 ? -1 : 1;
    const pts = [{ x: cx, y: cy }];
    for (let i = 1; i < len; i++) {
      pts.push({
        x: pts[i - 1].x + dir * (15 + Math.random() * 25),
        y: pts[i - 1].y + (Math.random() - 0.3) * 20
      });
    }
    branches.push({ pts, life: 4 + Math.floor(Math.random() * 8), maxLife: 12 });
  }

  function drawBranches() {
    for (let i = branches.length - 1; i >= 0; i--) {
      const b = branches[i];
      const alpha = (b.life / b.maxLife) * 0.7;
      ctx.beginPath();
      ctx.moveTo(b.pts[0].x, b.pts[0].y);
      for (let j = 1; j < b.pts.length; j++) ctx.lineTo(b.pts[j].x, b.pts[j].y);
      ctx.strokeStyle = `rgba(255,220,80,${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      b.life--;
      if (b.life <= 0) branches.splice(i, 1);
    }
  }

  function loop() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Background — deep dark with subtle warm tint at center
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2;
    // Wide warm radial bg behind the beam
    const bg = ctx.createRadialGradient(cx, H * 0.5, 0, cx, H * 0.5, W * 0.35);
    bg.addColorStop(0, 'rgba(60,10,0,0.55)');
    bg.addColorStop(0.5, 'rgba(30,5,0,0.3)');
    bg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const points = getLightningPath(W, H, t);

    // Spawn particles along beam
    if (particles.length < MAX_P) {
      const numSpawn = 4 + Math.floor(Math.random() * 6);
      for (let s = 0; s < numSpawn; s++) {
        const idx = Math.floor(Math.random() * points.length);
        spawnParticle(points[idx].x, points[idx].y);
      }
    }
    // Spawn branches
    const midPt = points[Math.floor(points.length / 2)];
    spawnBranch(midPt.x, midPt.y);

    drawParticles();
    drawBranches();
    drawBeam(points, W, H, t);

    t += 0.018;
    requestAnimationFrame(loop);
  }
  loop();
