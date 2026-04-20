// matrix.js - Matrix Rain Animation (Slower version)

(function () {
  const canvas = document.getElementById("matrixCanvas");
  const ctx = canvas.getContext("2d");

  let animationId;
  let isRunning = true;

  // Matrix characters (mix of katakana, numbers, and symbols)
  const matrixChars =
    "アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*()";

  const chars = matrixChars.split("");

  let fontSize = 14;
  let columns;
  let drops = [];

  // Speed control - lower = slower (default was 1)
  const speed = 0.33; // 3x slower than original

  // Initialize/resize canvas
  function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    columns = Math.floor(canvas.width / fontSize);
    drops = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }
  }

  // Draw frame
  function draw() {
    // Semi-transparent black to create trail effect
    // Lower alpha = longer trails
    ctx.fillStyle = "rgba(13, 13, 13, 0.03)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff41";
    ctx.font = fontSize + "px 'Share Tech Mono', monospace";

    for (let i = 0; i < drops.length; i++) {
      // Random character
      const char = chars[Math.floor(Math.random() * chars.length)];

      // Calculate position
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // Vary brightness for depth effect
      const brightness = Math.random();
      if (brightness > 0.95) {
        ctx.fillStyle = "#ffffff"; // Bright white head
      } else if (brightness > 0.8) {
        ctx.fillStyle = "#00ff41"; // Bright green
      } else {
        ctx.fillStyle = "#008f11"; // Dim green
      }

      ctx.fillText(char, x, y);

      // Reset drop when it goes off screen
      if (y > canvas.height && Math.random() > 0.99) {
        drops[i] = 0;
      }

      // Slower increment
      drops[i] += speed;
    }
  }

  // Animation loop with frame limiting
  let lastTime = 0;
  const fps = 30; // Limit to 30 FPS for smoother, slower feel
  const frameInterval = 1000 / fps;

  function animate(currentTime) {
    if (!isRunning) return;

    animationId = requestAnimationFrame(animate);

    const deltaTime = currentTime - lastTime;

    if (deltaTime >= frameInterval) {
      lastTime = currentTime - (deltaTime % frameInterval);
      draw();
    }
  }

  // Toggle rain
  function toggleRain() {
    isRunning = !isRunning;
    const btn = document.getElementById("toggleRain");

    if (isRunning) {
      lastTime = 0;
      requestAnimationFrame(animate);
      canvas.style.opacity = "0.3";
      if (btn) btn.innerHTML = '<i class="fas fa-cloud-rain"></i>';
    } else {
      cancelAnimationFrame(animationId);
      canvas.style.opacity = "0.1";
      if (btn) btn.innerHTML = '<i class="fas fa-cloud"></i>';
    }
  }

  // Initialize
  initCanvas();
  requestAnimationFrame(animate);

  // Event listeners
  window.addEventListener("resize", () => {
    initCanvas();
  });

  const toggleBtn = document.getElementById("toggleRain");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleRain);
  }

  // Reduce animation when tab is not visible (performance)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else if (isRunning) {
      lastTime = 0;
      requestAnimationFrame(animate);
    }
  });
})();
