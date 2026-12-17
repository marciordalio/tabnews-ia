"use client";

import { useEffect } from "react";

export default function Confetti() {
  useEffect(() => {
    let frame: number;

    // Importação dinâmica: canvas-confetti não entra no bundle crítico
    import("canvas-confetti").then((mod) => {
      const fire = mod.default;

      // Dois canhões — canto inferior esquerdo e direito — disparam juntos
      // em rajadas pequenas para cobrir a tela inteira sem travar a thread
      function shoot() {
        fire({
          particleCount: 6,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 1 },
          startVelocity: 55,
          ticks: 200,
        });
        fire({
          particleCount: 6,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 1 },
          startVelocity: 55,
          ticks: 200,
        });
      }

      // Dispara por ~3 segundos a 60fps, ~6 partículas por canhão por frame
      const end = Date.now() + 3000;

      function loop() {
        if (Date.now() > end) return;
        shoot();
        frame = requestAnimationFrame(loop);
      }

      loop();
    });

    return () => {
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
