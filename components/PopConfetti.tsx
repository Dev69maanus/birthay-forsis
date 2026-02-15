
import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

export const triggerPopConfetti = (x: number, y: number) => {
  const scalar = 2;
  const triangle = confetti.shapeFromPath({ path: 'M0 10 L5 0 L10 10z' });

  confetti({
    shapes: [triangle, 'circle'],
    particleCount: 40,
    spread: 70,
    origin: { x: x / window.innerWidth, y: y / window.innerHeight },
    colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'],
    scalar
  });
};

export const triggerCelebration = () => {
  const duration = 5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

  const interval: any = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
};
