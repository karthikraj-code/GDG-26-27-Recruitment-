import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Particle[] = [];
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 18 : 32;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.4,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.16 + 0.04,
      });
    }

    let frameCount = 0;
    const animate = () => {
      // Only draw every other frame on mobile (30fps instead of 60fps)
      if (isMobile && frameCount % 2 !== 0) {
        frameCount++;
        requestAnimationFrame(animate);
        return;
      }
      frameCount++;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(248, 250, 252, 0.01)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(66, 133, 244, ${particle.opacity})`;
        ctx.fill();
      });

      // Draw connecting lines only on desktop and less frequently
      if (!isMobile && frameCount % 2 === 0) {
        particles.forEach((p1, i) => {
          // Only check nearby particles (optimization)
          for (let j = i + 1; j < Math.min(i + 5, particles.length); j++) {
            const p2 = particles[j];
            const distance = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (distance < 150) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(66, 133, 244, ${0.05 * (1 - distance / 150)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        });
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ 
        background: `
          radial-gradient(ellipse 70% 45% at 50% -5%, hsl(214 89% 52% / 0.05) 0%, transparent 55%),
          radial-gradient(ellipse 55% 35% at 85% 100%, hsl(0 79% 60% / 0.04) 0%, transparent 40%),
          linear-gradient(180deg, hsl(214 100% 97%) 0%, #ffffff 100%)
        `
      }}
    />
  );
};

export default ParticleBackground;
