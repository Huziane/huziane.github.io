/* ---------------------------------------------------------
   main.js - petits utilitaires
   --------------------------------------------------------- */
(function () {
  "use strict";
  // Année courante dans le footer.
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Visionneuse d'images
  (function () {
    var dialog = document.createElement("dialog");
    dialog.className = "image-viewer";

    var close = document.createElement("button");
    close.type = "button";
    close.className = "image-viewer-close";
    close.setAttribute("aria-label", "Close enlarged image");
    close.textContent = "×";

    var enlarged = document.createElement("img");
    enlarged.alt = "";

    dialog.appendChild(close);
    dialog.appendChild(enlarged);
    document.body.appendChild(dialog);

    function closeViewer() {
      if (dialog.open) dialog.close();
    }

    close.addEventListener("click", closeViewer);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeViewer();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeViewer();
    });

    document.querySelectorAll(".post-figure img").forEach(function (image) {
      image.setAttribute("tabindex", "0");
      image.setAttribute("role", "button");
      image.setAttribute("aria-label", "Enlarge screenshot");

      function openViewer() {
        enlarged.src = image.currentSrc || image.src;
        enlarged.alt = image.alt;
        dialog.showModal();
      }

      image.addEventListener("click", openViewer);
      image.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventElementDefault();
          openViewer();
        }
      });
    });
  })();

  // Particules animées et ondulations sur la bannière d'accueil
  (function () {
    var hero = document.querySelector(".cyber-home .cyber-hero");
    var canvas = document.getElementById("cyber-particles");
    if (!hero || !canvas) return;

    var context = canvas.getContext("2d");
    var particles = [];
    var ripples = [];
    var pointer = { x: -1000, y: -1000, active: false };
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      var rect = hero.getBoundingClientRect();
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      var count = Math.max(18, Math.min(42, Math.round(rect.width / 32)));
      particles = Array.from({ length: count }, function (_, index) {
        return {
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - .5) * .18,
          vy: (Math.random() - .5) * .18,
          radius: index % 7 === 0 ? 1.8 : .8 + Math.random() * .8,
          phase: Math.random() * Math.PI * 2
        };
      });
    }

    function draw() {
      var rect = hero.getBoundingClientRect();
      context.clearRect(0, 0, rect.width, rect.height);

      particles.forEach(function (particle) {
        if (!reduceMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.phase += .018;
        }

        if (particle.x < -10) particle.x = rect.width + 10;
        if (particle.x > rect.width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = rect.height + 10;
        if (particle.y > rect.height + 10) particle.y = -10;

        if (pointer.active) {
          var dx = particle.x - pointer.x;
          var dy = particle.y - pointer.y;
          var distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > 0 && distance < 120) {
            var force = (120 - distance) / 120;
            particle.x += dx / distance * force * 1.1;
            particle.y += dy / distance * force * 1.1;
          }
        }

        var glow = .5 + Math.sin(particle.phase) * .25;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(222, 193, 255, " + glow + ")";
        context.fill();
      });

      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var a = particles[i];
          var b = particles[j];
          var dx = a.x - b.x;
          var dy = a.y - b.y;
          var distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 85) {
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.strokeStyle = "rgba(188, 147, 224, " + (.12 * (1 - distance / 85)) + ")";
            context.lineWidth = .6;
            context.stroke();
          }
        }
      }

      ripples = ripples.filter(function (ripple) {
        ripple.radius += reduceMotion ? 0 : 2.2;
        ripple.life -= reduceMotion ? .08 : .025;
        context.beginPath();
        context.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        context.strokeStyle = "rgba(215, 188, 255, " + Math.max(0, ripple.life) + ")";
        context.lineWidth = 1;
        context.stroke();
        return ripple.life > 0;
      });

      if (!reduceMotion) requestAnimationFrame(draw);
    }

    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    });

    hero.addEventListener("pointerleave", function () {
      pointer.active = false;
    });

    hero.addEventListener("pointerdown", function (event) {
      var rect = hero.getBoundingClientRect();
      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        radius: 5,
        life: 1
      });
      if (reduceMotion) draw();
    });

    window.addEventListener("resize", resize);
    resize();
    draw();
  })();

  // Étoiles volantes interactives & filaments lavande (thème gentille sorcière)
  (function () {
    if (document.getElementById("witch-stars")) return;

    var canvas = document.createElement("canvas");
    canvas.id = "witch-stars";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:0;";
    document.body.insertBefore(canvas, document.body.firstChild);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var pointer = { x: -9999, y: -9999, active: false };
    var width = 0;
    var height = 0;
    var stars = [];
    var bats = [];
    var sparks = [];
    var ripples = [];
    var tick = 0;

    var palette = [
      "rgba(59, 130, 246, ",  // cobalt blue
      "rgba(96, 165, 250, ",  // sapphire glow
      "rgba(221, 181, 108, ", // keyhole gold
      "rgba(147, 197, 253, "  // pale blue flame
    ];

    function makeStar() {
      var r = Math.random();
      var kind = r < 0.14 ? "moon" : (r < 0.28 ? "sigil" : (r < 0.52 ? "diamond" : "dot"));
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.06 - Math.random() * 0.14,
        size: kind === "sigil" ? 8 + Math.random() * 7 : (kind === "moon" ? 5.5 + Math.random() * 3.5 : (kind === "diamond" ? 3.5 + Math.random() * 3 : 1.2 + Math.random() * 1.6)),
        kind: kind,
        color: palette[Math.floor(Math.random() * palette.length)],
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.008,
        boost: 0
      };
    }

    function resize() {
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      var target = Math.max(24, Math.min(48, Math.round((width * height) / 34000)));
      stars = Array.from({ length: target }, makeStar);

      var batCount = Math.max(8, Math.min(18, Math.round(width / 95)));
      bats = Array.from({ length: batCount }, makeBat);
    }

    function makeBat() {
      var dir = Math.random() < 0.5 ? 1 : -1;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: dir * (0.45 + Math.random() * 0.55),
        vy: (Math.random() - 0.5) * 0.28,
        size: 7 + Math.random() * 6,
        flap: Math.random() * Math.PI * 2,
        flapSpeed: 0.14 + Math.random() * 0.09,
        boost: 0
      };
    }

    function drawBat(x, y, size, flap, vx, vy, alpha, boost) {
      var wingY = Math.sin(flap) * size * 0.55;
      var tilt = Math.atan2(vy, Math.abs(vx) + 0.5) * 0.45 * (vx < 0 ? -1 : 1);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);
      ctx.beginPath();
      // Left wing
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-size * 0.55, -size * 0.65 + wingY, -size, -wingY * 0.4);
      ctx.quadraticCurveTo(-size * 0.55, size * 0.22 + wingY * 0.3, -size * 0.22, size * 0.18);
      // Body & ears
      ctx.lineTo(-size * 0.1, -size * 0.22);
      ctx.lineTo(0, -size * 0.08);
      ctx.lineTo(size * 0.1, -size * 0.22);
      ctx.lineTo(size * 0.22, size * 0.18);
      // Right wing
      ctx.quadraticCurveTo(size * 0.55, size * 0.22 + wingY * 0.3, size, -wingY * 0.4);
      ctx.quadraticCurveTo(size * 0.55, -size * 0.65 + wingY, 0, 0);
      ctx.closePath();

      ctx.fillStyle = boost > 0.15
        ? "rgba(147, 197, 253, " + Math.min(0.9, alpha + 0.25) + ")"
        : "rgba(96, 165, 250, " + alpha + ")";
      ctx.shadowColor = "rgba(59, 130, 246, " + (0.35 + boost * 0.45) + ")";
      ctx.shadowBlur = 6 + boost * 8;
      ctx.fill();
      ctx.restore();
    }

    function drawDiamond(x, y, r, rot, fill, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.45, 0);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.45, 0);
      ctx.closePath();
      ctx.fillStyle = fill + alpha + ")";
      ctx.shadowColor = fill + Math.min(0.8, alpha) + ")";
      ctx.shadowBlur = r * 1.4;
      ctx.fill();
      ctx.restore();
    }

    function drawCrescent(x, y, r, rot, fill, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.35 * Math.PI, 1.65 * Math.PI, false);
      ctx.arc(r * 0.42, 0, r * 0.78, 1.55 * Math.PI, 0.45 * Math.PI, true);
      ctx.closePath();
      ctx.fillStyle = fill + alpha + ")";
      ctx.shadowColor = fill + Math.min(0.75, alpha) + ")";
      ctx.shadowBlur = r * 1.3;
      ctx.fill();
      ctx.restore();
    }

    function drawSigilRing(x, y, r, rot, fill, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = fill + (alpha * 0.65) + ")";
      ctx.lineWidth = 0.85;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function drawConstellations() {
      if (!pointer.active) return;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var dx = s.x - pointer.x;
        var dy = s.y - pointer.y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < 155) {
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(s.x, s.y);
          ctx.strokeStyle = "rgba(96, 165, 250, " + ((1 - d / 155) * 0.24) + ")";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    function draw() {
      tick += 1;
      ctx.clearRect(0, 0, width, height);
      drawConstellations();

      stars.forEach(function (s) {
        if (!reduceMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.phase += 0.02;
          s.rot += s.rotSpeed;
        }

        if (s.x < -20) s.x = width + 20;
        if (s.x > width + 20) s.x = -20;
        if (s.y < -20) s.y = height + 20;
        if (s.y > height + 20) s.y = -20;

        if (pointer.active) {
          var dx = s.x - pointer.x;
          var dy = s.y - pointer.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0 && dist < 135) {
            var force = (135 - dist) / 135;
            s.x += (dx / dist) * force * 2.1;
            s.y += (dy / dist) * force * 2.1;
            s.boost = Math.min(1, s.boost + force * 0.22);
          }
        }
        s.boost *= 0.94;

        var alpha = Math.min(0.88, 0.26 + Math.sin(s.phase) * 0.2 + s.boost * 0.52);
        var scale = 1 + s.boost * 0.55;

        if (s.kind === "sigil") {
          drawSigilRing(s.x, s.y, s.size * scale, s.rot, s.color, alpha);
        } else if (s.kind === "moon") {
          drawCrescent(s.x, s.y, s.size * scale, s.rot, s.color, alpha);
        } else if (s.kind === "diamond") {
          drawDiamond(s.x, s.y, s.size * scale, s.rot, s.color, alpha);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * scale, 0, Math.PI * 2);
          ctx.fillStyle = s.color + alpha + ")";
          ctx.fill();
        }
      });

      bats.forEach(function (b) {
        if (!reduceMotion) {
          b.x += b.vx * (1 + b.boost * 1.4);
          b.y += b.vy + Math.sin(b.flap * 0.5) * 0.18;
          b.flap += b.flapSpeed * (1 + b.boost * 1.2);
        }

        if (b.x < -30) b.x = width + 30;
        if (b.x > width + 30) b.x = -30;
        if (b.y < -30) b.y = height + 30;
        if (b.y > height + 30) b.y = -30;

        if (pointer.active) {
          var dx = b.x - pointer.x;
          var dy = b.y - pointer.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0 && dist < 160) {
            var force = (160 - dist) / 160;
            b.x += (dx / dist) * force * 3.2;
            b.y += (dy / dist) * force * 3.2;
            b.boost = Math.min(1, b.boost + force * 0.3);
          }
        }
        b.boost *= 0.93;

        drawBat(b.x, b.y, b.size * (1 + b.boost * 0.25), b.flap, b.vx, b.vy, 0.42 + b.boost * 0.4, b.boost);
      });

      sparks = sparks.filter(function (sp) {
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.03;
        if (sp.life <= 0) return false;
        drawDiamond(sp.x, sp.y, sp.size * sp.life, sp.rot, sp.color, sp.life * 0.72);
        return true;
      });

      ripples = ripples.filter(function (r) {
        r.radius += 2.2;
        r.life -= 0.03;
        if (r.life <= 0) return false;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(212, 180, 117, " + r.life * 0.35 + ")";
        ctx.lineWidth = 1;
        ctx.stroke();
        return true;
      });

      if (!reduceMotion) requestAnimationFrame(draw);
    }

    function spawnSparks(x, y, count, speed) {
      for (var i = 0; i < count; i++) {
        sparks.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * speed,
          vy: -0.3 - Math.random() * (speed * 0.6),
          size: 3.2 + Math.random() * 3.8,
          rot: Math.random() * Math.PI,
          color: palette[Math.floor(Math.random() * palette.length)],
          life: 1
        });
      }
    }

    var lastSpark = 0;
    function handleMove(x, y) {
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;

      var now = performance.now();
      if (!reduceMotion && now - lastSpark > 40) {
        lastSpark = now;
        spawnSparks(x, y, 1, 0.9);
      }
    }

    window.addEventListener("pointermove", function (event) {
      handleMove(event.clientX, event.clientY);
    });

    window.addEventListener("pointerleave", function () {
      pointer.active = false;
    });

    window.addEventListener("pointerdown", function (event) {
      if (reduceMotion) return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      ripples.push({ x: event.clientX, y: event.clientY, radius: 6, life: 1 });
      spawnSparks(event.clientX, event.clientY, 5, 1.8);
    });

    window.addEventListener("touchstart", function (event) {
      if (!event.touches || !event.touches.length) return;
      var t = event.touches[0];
      pointer.x = t.clientX;
      pointer.y = t.clientY;
      pointer.active = true;
      if (!reduceMotion) {
        ripples.push({ x: t.clientX, y: t.clientY, radius: 6, life: 1 });
        spawnSparks(t.clientX, t.clientY, 5, 1.8);
      }
    }, { passive: true });

    window.addEventListener("touchmove", function (event) {
      if (!event.touches || !event.touches.length) return;
      var t = event.touches[0];
      handleMove(t.clientX, t.clientY);
    }, { passive: true });

    window.addEventListener("touchend", function () {
      setTimeout(function () { pointer.active = false; }, 220);
    }, { passive: true });

    window.addEventListener("resize", resize);
    resize();
    draw();
  })();
})();

if (window.Event && !Event.prototype.preventElementDefault) {
  Event.prototype.preventElementDefault = Event.prototype.preventDefault;
}
