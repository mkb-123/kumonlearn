import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { NumberBubble } from '../../components/NumberBubble';
import type { Question } from '../../lib/types';

interface Props {
  question: Extract<Question, { kind: 'tap-swap' }>;
  onCorrect: () => void;
  onWrong: () => void;
}

export function TapSwap({ question, onCorrect, onWrong }: Props) {
  const [seq, setSeq] = useState<number[]>(question.sequence);
  const [selected, setSelected] = useState<number | null>(null);
  const wrongCountedRef = useRef(false);
  const [shakeKey, setShakeKey] = useState(0);
  const sorted = [...question.sequence].sort((a, b) => a - b);
  const done =
    seq.length === sorted.length && seq.every((v, i) => v === sorted[i]);

  const tap = (idx: number) => {
    if (done) return;
    if (selected === null) {
      setSelected(idx);
      return;
    }
    if (selected === idx) {
      setSelected(null);
      return;
    }
    const next = seq.slice();
    [next[selected], next[idx]] = [next[idx], next[selected]];
    setSelected(null);
    setSeq(next);
    const sortedOk = next.every((v, i) => v === sorted[i]);
    if (sortedOk) {
      setTimeout(onCorrect, 280);
    } else {
      // Count one mistake the first time they make a wrong move
      if (!wrongCountedRef.current) {
        wrongCountedRef.current = true;
        onWrong();
        setShakeKey((k) => k + 1);
      }
    }
  };

  return (
    <>
      <p className="question-prompt">Put them in order. Tap two to swap.</p>
      <motion.div
        key={shakeKey}
        className="bubble-row"
        animate={shakeKey ? { x: [0, -8, 8, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {seq.map((v, i) => (
          <NumberBubble
            key={`${v}-${i}`}
            value={v}
            filled={selected === i || done}
            onClick={() => tap(i)}
          />
        ))}
      </motion.div>
      <p style={{ color: 'var(--ink-soft)', fontSize: 14 }}>Smallest on the left ➡️ biggest on the right</p>
    </>
  );
}
