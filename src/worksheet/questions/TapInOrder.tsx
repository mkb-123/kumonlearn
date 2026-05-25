import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NumberBubble } from '../../components/NumberBubble';
import type { Question } from '../../lib/types';
import { mulberry32 } from '../../lib/rng';

interface Props {
  question: Extract<Question, { kind: 'tap-in-order' }>;
  seed: number;
  onCorrect: () => void;
  onWrong: () => void;
}

export function TapInOrder({ question, seed, onCorrect, onWrong }: Props) {
  const sorted = useMemo(() => [...question.numbers].sort((a, b) => a - b), [question.numbers]);
  const positions = useMemo(() => {
    // Deterministic scattered positions, no overlaps (simple grid + jitter).
    const rng = mulberry32(seed ^ 0x9e3779b9);
    const cols = 3;
    const rows = Math.ceil(question.numbers.length / cols);
    const cellW = 100 / cols;
    const cellH = 100 / rows;
    return question.numbers.map((_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const jitterX = (rng() - 0.5) * cellW * 0.3;
      const jitterY = (rng() - 0.5) * cellH * 0.3;
      const x = cellW * col + cellW / 2 + jitterX;
      const y = cellH * row + cellH / 2 + jitterY;
      return { x, y };
    });
  }, [question.numbers, seed]);

  const [tappedIdx, setTappedIdx] = useState<number>(0);
  const [shakeKey, setShakeKey] = useState(0);

  const nextExpected = sorted[tappedIdx];

  const onTap = (value: number) => {
    if (value === nextExpected) {
      const newCount = tappedIdx + 1;
      setTappedIdx(newCount);
      if (newCount === sorted.length) {
        setTimeout(onCorrect, 220);
      }
    } else {
      setShakeKey((k) => k + 1);
      onWrong();
    }
  };

  const taken = new Set(sorted.slice(0, tappedIdx));

  return (
    <>
      <p className="question-prompt">
        Tap <span style={{ fontSize: 36 }}>{nextExpected}</span> next!
      </p>
      <motion.div
        key={shakeKey}
        className="bubble-scatter"
        animate={shakeKey ? { x: [0, -8, 8, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <AnimatePresence>
          {question.numbers.map((n, i) => {
            const isTaken = taken.has(n);
            const pos = positions[i];
            return (
              <motion.div
                key={n}
                style={{
                  position: 'absolute',
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 16 }}
              >
                {!isTaken && (
                  <NumberBubble value={n} onClick={() => onTap(n)} />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
