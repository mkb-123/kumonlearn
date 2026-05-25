import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export function fireConfetti() {
  const defaults = {
    spread: 80,
    ticks: 100,
    gravity: 0.9,
    decay: 0.94,
    startVelocity: 32,
    shapes: ['circle' as const],
    colors: ['#FFB400', '#3FB8FF', '#8B5CF6', '#22C55E', '#EF4444', '#06B6D4'],
  };

  confetti({ ...defaults, origin: { x: 0.2, y: 0.6 }, particleCount: 60 });
  confetti({ ...defaults, origin: { x: 0.8, y: 0.6 }, particleCount: 60 });
  confetti({ ...defaults, origin: { x: 0.5, y: 0.3 }, particleCount: 80 });
}

export function ConfettiOnMount() {
  useEffect(() => {
    fireConfetti();
  }, []);
  return null;
}
