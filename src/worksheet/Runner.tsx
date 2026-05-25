import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { LevelDefinition, Question } from '../lib/types';
import { worksheetSeed } from '../lib/rng';
import { TapInOrder } from './questions/TapInOrder';
import { FindNumber } from './questions/FindNumber';
import { TapSwap } from './questions/TapSwap';
import { FillMissing } from './questions/FillMissing';
import { TraceNumber } from './questions/TraceNumber';
import { AddQuestion } from './questions/Add';
import { recordWorksheetResult } from '../lib/progress';
import { BigButton } from '../components/Button';
import { fireConfetti } from '../components/Confetti';

interface Props {
  level: LevelDefinition;
  worksheetNumber: number;
}

type Phase = 'playing' | 'result';

export function WorksheetRunner({ level, worksheetNumber }: Props) {
  const navigate = useNavigate();
  const seed = useMemo(
    () => worksheetSeed(level.id, worksheetNumber),
    [level.id, worksheetNumber],
  );
  const questions = useMemo(
    () => level.generateWorksheet(worksheetNumber, seed),
    [level, worksheetNumber, seed],
  );

  const [idx, setIdx] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [wrongOnCurrent, setWrongOnCurrent] = useState(false);
  const [phase, setPhase] = useState<Phase>('playing');
  const [outcome, setOutcome] = useState<{
    stickerEmoji: string;
    levelJustCompleted: boolean;
    unlockedLevel: string | null;
  } | null>(null);

  const currentQ = questions[idx];

  const advance = () => {
    if (!wrongOnCurrent) setFirstTryCorrect((c) => c + 1);
    setWrongOnCurrent(false);
    if (idx + 1 >= questions.length) {
      const score = firstTryCorrect + (wrongOnCurrent ? 0 : 1);
      const result = recordWorksheetResult(level.id, worksheetNumber, score);
      setOutcome({
        stickerEmoji: result.newSticker.emoji,
        levelJustCompleted: result.levelJustCompleted,
        unlockedLevel: result.unlockedLevel,
      });
      setPhase('result');
    } else {
      setIdx((i) => i + 1);
    }
  };

  const onWrong = () => setWrongOnCurrent(true);

  useEffect(() => {
    if (phase === 'result' && outcome?.levelJustCompleted) {
      fireConfetti();
    }
  }, [phase, outcome]);

  const progressPct = ((idx + (phase === 'result' ? 1 : 0)) / questions.length) * 100;

  if (phase === 'result' && outcome) {
    const score = firstTryCorrect;
    const maxScore = questions.length;
    const isGreat = score >= 8;
    return (
      <div className="page" style={{ ['--accent' as string]: level.colour }}>
        <div className="runner-header">
          <button className="icon-btn" onClick={() => navigate(`/level/${level.id}`)} aria-label="Back">
            ✕
          </button>
          <div className="progress-bar"><div style={{ width: '100%' }} /></div>
        </div>
        <motion.div
          className="result-screen"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="result-emoji">{isGreat ? '🎉' : '👍'}</div>
          <div className="result-score">
            {score} / {maxScore}
          </div>
          <p style={{ marginTop: 0 }}>
            {isGreat ? 'Brilliant!' : 'Good try!'}
          </p>
          {outcome.stickerEmoji && (
            <>
              <p className="section-label">You earned a sticker!</p>
              <motion.div
                className="sticker-reveal"
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.2 }}
              >
                {outcome.stickerEmoji}
              </motion.div>
            </>
          )}
          {outcome.levelJustCompleted && (
            <p style={{ fontSize: 22, fontWeight: 700, marginTop: 8 }}>
              {outcome.unlockedLevel
                ? `Level ${level.id} done! Level ${outcome.unlockedLevel} unlocked! 🔓`
                : `All levels done! 🏆`}
            </p>
          )}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 12 }}>
            <BigButton
              accent={level.colour}
              onClick={() => navigate(`/level/${level.id}`)}
            >
              More worksheets
            </BigButton>
            {worksheetNumber < level.worksheetCount && (
              <BigButton
                accent={level.colour}
                variant="secondary"
                onClick={() => navigate(`/level/${level.id}/worksheet/${worksheetNumber + 1}`)}
              >
                Next worksheet →
              </BigButton>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page" style={{ ['--accent' as string]: level.colour }}>
      <div className="runner-header">
        <button className="icon-btn" onClick={() => navigate(`/level/${level.id}`)} aria-label="Back">
          ✕
        </button>
        <div className="progress-bar">
          <div style={{ width: `${progressPct}%` }} />
        </div>
        <div className="score-pill">⭐ {firstTryCorrect}</div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          className="question-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.25 }}
        >
          <QuestionView question={currentQ} seed={seed + idx} onCorrect={advance} onWrong={onWrong} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function QuestionView({
  question,
  seed,
  onCorrect,
  onWrong,
}: {
  question: Question;
  seed: number;
  onCorrect: () => void;
  onWrong: () => void;
}) {
  switch (question.kind) {
    case 'tap-in-order':
      return <TapInOrder question={question} seed={seed} onCorrect={onCorrect} onWrong={onWrong} />;
    case 'find-number':
      return <FindNumber question={question} onCorrect={onCorrect} onWrong={onWrong} />;
    case 'tap-swap':
      return <TapSwap question={question} onCorrect={onCorrect} onWrong={onWrong} />;
    case 'fill-missing':
      return <FillMissing question={question} onCorrect={onCorrect} onWrong={onWrong} />;
    case 'trace-number':
      return <TraceNumber question={question} onCorrect={onCorrect} onWrong={onWrong} />;
    case 'add':
      return <AddQuestion question={question} onCorrect={onCorrect} onWrong={onWrong} />;
  }
}
