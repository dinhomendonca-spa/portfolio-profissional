
"use client";

import { useEffect, useRef } from "react";

type Point = {
  x: number;
  y: number;
  z: number;
};

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let rotation = 0;
    let lastTime = 0;

    const mouse = {
      x: 0,
      y: 0,
    };

    const tilt = {
      x: 0,
      y: 0,
    };

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const points: Point[] = [];
    const total = 1400;

    const goldenAngle =
      Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < total; i++) {
      const y = 1 - ((i + 0.5) / total) * 2;

      const radius = Math.sqrt(1 - y * y);

      const theta = goldenAngle * i;

      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      });
    }

    function resize() {
      if (!canvas || !ctx) return;

      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(
        dpr, 0, 0, dpr, 0, 0
      );
    }

    function handleMouse(event: MouseEvent) {
      mouse.x =
        (event.clientX - width / 2) / width;

      mouse.y =
        (event.clientY - height / 2) / height;
    }

    function project(
      point: Point,
      radius: number,
      centerX: number,
      centerY: number
    ) {
      const angleY = rotation + tilt.x;

      const angleX = 0.25 + tilt.y;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const x =
        point.x * cosY - point.z * sinY;

      let z =
        point.x * sinY + point.z * cosY;

      const y =
        point.y * cosX - z * sinX;

      z = point.y * sinX + z * cosX;

      const perspective = 4 / (4 - z);

      return {
        x: centerX + x * radius * perspective,
        y: centerY + y * radius * perspective,
        z,
        perspective,
      };
    }

    function draw(time: number) {
      if (!ctx) return;

      const delta = lastTime
        ? Math.min(time - lastTime, 50)
        : 16;

      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      if (!motion.matches) {
        rotation += delta * 0.00025;

        tilt.x +=
          (mouse.x * 0.8 - tilt.x) * 0.035;

        tilt.y +=
          (mouse.y * 0.5 - tilt.y) * 0.035;
      }

      const mobile = width < 768;

      const radius = Math.min(
        width * (mobile ? 0.36 : 0.28),
        height * 0.4
      );

      const centerX = width * (
        mobile ? 0.65 : 0.78
      );

      const centerY = height * 0.48;

      // ILUMINAÇÃO DO GLOBO

      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.2,
        centerX,
        centerY,
        radius * 1.65
      );

      glow.addColorStop(
        0,
        "rgba(6, 182, 212, 0.16)"
      );

      glow.addColorStop(
        0.5,
        "rgba(37, 99, 235, 0.09)"
      );

      glow.addColorStop(
        1,
        "rgba(0, 0, 0, 0)"
      );

      ctx.fillStyle = glow;

      ctx.fillRect(0, 0, width, height);

      // MERIDIANOS

      for (let i = 0; i < 16; i++) {
        const longitude =
          (i / 16) * Math.PI;

        ctx.beginPath();

        for (let j = 0; j <= 100; j++) {
          const angle =
            (j / 100) * Math.PI * 2;

          const point = project(
            {
              x:
                Math.cos(angle) *
                Math.cos(longitude),

              y: Math.sin(angle),

              z:
                Math.cos(angle) *
                Math.sin(longitude),
            },
            radius,
            centerX,
            centerY
          );

          if (j === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        }

        ctx.strokeStyle =
          "rgba(34, 211, 238, 0.17)";

        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // PARALELOS

      for (let i = 1; i < 16; i++) {
        const latitude =
          (i / 16) * Math.PI;

        ctx.beginPath();

        for (let j = 0; j <= 100; j++) {
          const angle =
            (j / 100) * Math.PI * 2;

          const point = project(
            {
              x:
                Math.sin(latitude) *
                Math.cos(angle),

              y: Math.cos(latitude),

              z:
                Math.sin(latitude) *
                Math.sin(angle),
            },
            radius,
            centerX,
            centerY
          );

          if (j === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        }

        ctx.strokeStyle =
          "rgba(56, 189, 248, 0.15)";

        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // PONTOS HOLOGRÁFICOS

      for (const point of points) {
        const projected = project(
          point,
          radius,
          centerX,
          centerY
        );

        const opacity =
          0.12 + ((projected.z + 1) / 2) * 0.8;

        const size =
          projected.z > 0 ? 1.7 : 0.8;

        ctx.beginPath();

        ctx.arc(
          projected.x,
          projected.y,
          size * projected.perspective,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(67, 225, 255, ${opacity})`;

        ctx.fill();
      }

      // ANÉIS ORBITAIS

      ctx.save();

      ctx.translate(centerX, centerY);

      ctx.rotate(-0.35);

      ctx.beginPath();

      ctx.ellipse(
        0,
        0,
        radius * 1.5,
        radius * 0.38,
        0,
        0,
        Math.PI * 2
      );

      ctx.strokeStyle =
        "rgba(34, 211, 238, 0.5)";

      ctx.lineWidth = 1;

      ctx.shadowColor = "#22d3ee";
      ctx.shadowBlur = 12;

      ctx.stroke();

      ctx.rotate(0.65);

      ctx.beginPath();

      ctx.ellipse(
        0,
        0,
        radius * 1.35,
        radius * 0.48,
        0,
        0,
        Math.PI * 2
      );

      ctx.strokeStyle =
        "rgba(139, 92, 246, 0.4)";

      ctx.stroke();

      ctx.restore();

      // SATÉLITES LUMINOSOS

      for (let i = 0; i < 3; i++) {
        const angle =
          rotation * (1.5 + i * 0.3) +
          i * 2.1;

        const x =
          centerX +
          Math.cos(angle) * radius * 1.4;

        const y =
          centerY +
          Math.sin(angle) * radius * 0.7;

        ctx.save();

        ctx.shadowColor = "#22d3ee";
        ctx.shadowBlur = 20;

        ctx.beginPath();

        ctx.arc(
          x,
          y,
          3,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = "#67e8f9";
        ctx.fill();

        ctx.restore();
      }

      if (!motion.matches) {
        animationId =
          requestAnimationFrame(draw);
      }
    }

    function restart() {
      cancelAnimationFrame(animationId);
      lastTime = 0;
      resize();
      draw(performance.now());
    }

    restart();

    window.addEventListener(
      "resize",
      restart
    );

    window.addEventListener(
      "mousemove",
      handleMouse
    );

    motion.addEventListener(
      "change",
      restart
    );

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "resize",
        restart
      );

      window.removeEventListener(
        "mousemove",
        handleMouse
      );

      motion.removeEventListener(
        "change",
        restart
      );
    };
  }, []);

  return (
    <div
      className="holographic-background"
      aria-hidden="true"
    >
      <div className="holographic-grid" />

      <div className="holographic-glow" />

      <canvas
        ref={canvasRef}
        className="holographic-canvas"
      />

      <div className="holographic-scan" />

      <div className="holographic-vignette" />
    </div>
  );
}
