import { useState } from 'react';
import { motion } from 'framer-motion';
import { NumberBubble } from '../../components/NumberBubble';
import type { Question } from '../../lib/types';

interface Props {
  question: Extract<Question, { kind: 'find-number' }>;
  onCorrect: () => void;
  onWrong: () => void;
}

export function FindNumber({ question, onCorrect, onWrong }: Props) {
  const [wrongKey, setWrongKey] = useState(0);
  const [found, setFound] = useState(false);

  const handle = (v: number) => {
    if (found) return;
    if (v === question.target) {
      setFound(true);
      setTimeout(onCorrect, 320);
    } else {
      setWrongKey((k) => k + 1);
      onWrong();
    }
  };

  return (
    <>
      <p className="question-prompt">Tap the number…</p>
      <div className="find-target">{question.target}</div>
      <motion.div
        key={wrongKey}
        className="find-grid"
        animate={wrongKey ? { x: [0, -8, 8, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {question.grid.map((n, i) => (
          <NumberBubble
            key={`${n}-${i}`}
            value={n}
            filled={found && n === question.target}
            onClick={() => handle(n)}
          />
        ))}
      </motion.div>
    </>
  );
}
