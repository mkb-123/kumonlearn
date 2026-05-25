import { useState } from 'react';
import { motion } from 'framer-motion';
import { NumberBubble } from '../../components/NumberBubble';
import type { Question } from '../../lib/types';

interface Props {
  question: Extract<Question, { kind: 'fill-missing' }>;
  onCorrect: () => void;
  onWrong: () => void;
}

export function FillMissing({ question, onCorrect, onWrong }: Props) {
  const blanks = question.sequence
    .map((v, idx) => (v === null ? idx : -1))
    .filter((idx) => idx >= 0);
  const [filled, setFilled] = useState<Record<number, number>>({});
  const [shakeKey, setShakeKey] = useState(0);

  const nextBlankIdx = blanks.find((bi) => filled[bi] === undefined);

  const display = question.sequence.map((v, idx) =>
    v !== null ? v : filled[idx] ?? null,
  );

  const handleChoice = (choice: number) => {
    if (nextBlankIdx === undefined) return;
    const blankPos = blanks.indexOf(nextBlankIdx);
    const expected = question.answer[blankPos];
    if (choice === expected) {
      const nextFilled = { ...filled, [nextBlankIdx]: choice };
      setFilled(nextFilled);
      const allDone = blanks.every((bi) => nextFilled[bi] !== undefined);
      if (allDone) setTimeout(onCorrect, 320);
    } else {
      setShakeKey((k) => k + 1);
      onWrong();
    }
  };

  return (
    <>
      <p className="question-prompt">What's missing?</p>
      <motion.div
        key={shakeKey}
        className="sequence-row"
        animate={shakeKey ? { x: [0, -8, 8, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {display.map((v, idx) =>
          v !== null ? (
            <div key={idx} className="seq-cell filled">
              {v}
            </div>
          ) : (
            <div key={idx} className="seq-cell blank">
              ?
            </div>
          ),
        )}
      </motion.div>
      <p className="section-label" style={{ marginTop: 12 }}>Pick the answer</p>
      <div className="choices">
        {question.choices.map((c) => (
          <NumberBubble
            key={c}
            value={c}
            size="large"
            onClick={() => handleChoice(c)}
            disabled={nextBlankIdx === undefined}
          />
        ))}
      </div>
    </>
  );
}
