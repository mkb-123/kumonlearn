import { useState } from 'react';
import { motion } from 'framer-motion';
import { NumberBubble } from '../../components/NumberBubble';
import type { Question } from '../../lib/types';

interface Props {
  question: Extract<Question, { kind: 'add' }>;
  onCorrect: () => void;
  onWrong: () => void;
}

function Dots({ count }: { count: number }) {
  // Show up to 5 across; pad with ghost dots for alignment.
  const dots = Array.from({ length: count });
  return (
    <div className="dots">
      {dots.map((_, i) => (
        <div key={i} className="dot" />
      ))}
    </div>
  );
}

export function AddQuestion({ question, onCorrect, onWrong }: Props) {
  const [shakeKey, setShakeKey] = useState(0);
  const [done, setDone] = useState(false);
  const answer = question.a + question.b;

  const handle = (c: number) => {
    if (done) return;
    if (c === answer) {
      setDone(true);
      setTimeout(onCorrect, 300);
    } else {
      setShakeKey((k) => k + 1);
      onWrong();
    }
  };

  return (
    <>
      <p className="question-prompt">How much altogether?</p>
      <motion.div
        key={shakeKey}
        className="add-row"
        animate={shakeKey ? { x: [0, -8, 8, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className="add-operand">
          {question.showDots && <Dots count={question.a} />}
          <span>{question.a}</span>
        </div>
        <span>+</span>
        <div className="add-operand">
          {question.showDots && <Dots count={question.b} />}
          <span>{question.b}</span>
        </div>
        <span>=</span>
        <div className="add-operand">
          <span>?</span>
        </div>
      </motion.div>
      <p className="section-label">Pick the answer</p>
      <div className="choices">
        {question.choices.map((c) => (
          <NumberBubble
            key={c}
            value={c}
            size="large"
            filled={done && c === answer}
            onClick={() => handle(c)}
          />
        ))}
      </div>
    </>
  );
}
