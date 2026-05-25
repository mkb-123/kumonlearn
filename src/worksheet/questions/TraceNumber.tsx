import { useEffect, useRef, useState } from 'react';
import type { Question } from '../../lib/types';
import { BigButton } from '../../components/Button';

interface Props {
  question: Extract<Question, { kind: 'trace-number' }>;
  onCorrect: () => void;
  onWrong: () => void;
}

// Coverage-based "tracing": render a giant digit outline, ask the child to
// drag a finger over it. We track which sub-cells of a 10x10 grid bounded by
// the digit have been touched. Once ~60% of the cells inside the digit are
// painted, count it as a pass. Very forgiving on purpose.
const GRID_N = 12;

export function TraceNumber({ question, onCorrect, onWrong }: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [painted, setPainted] = useState<Set<number>>(new Set());
  const [insideCells, setInsideCells] = useState<Set<number>>(new Set());
  const drawingRef = useRef(false);
  const wrongCountedRef = useRef(false);
  const [done, setDone] = useState(false);

  // Determine which grid cells fall "inside" the digit by hit-testing
  // against an off-screen canvas drawing of the digit text.
  useEffect(() => {
    const canvas = document.createElement('canvas');
    const w = 240;
    const h = 280;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 240px Fredoka, sans-serif';
    ctx.fillText(String(question.digit), w / 2, h / 2 + 8);
    const data = ctx.getImageData(0, 0, w, h).data;

    const inside = new Set<number>();
    const cellW = w / GRID_N;
    const cellH = h / GRID_N;
    for (let cy = 0; cy < GRID_N; cy++) {
      for (let cx = 0; cx < GRID_N; cx++) {
        const px = Math.floor(cx * cellW + cellW / 2);
        const py = Math.floor(cy * cellH + cellH / 2);
        const idx = (py * w + px) * 4;
        const alpha = data[idx + 3];
        if (alpha > 80) inside.add(cy * GRID_N + cx);
      }
    }
    setInsideCells(inside);
    setPainted(new Set());
    setDone(false);
    wrongCountedRef.current = false;
  }, [question.digit]);

  const pointToCell = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 240;
    const y = ((clientY - rect.top) / rect.height) * 280;
    if (x < 0 || y < 0 || x >= 240 || y >= 280) return null;
    const cellW = 240 / GRID_N;
    const cellH = 280 / GRID_N;
    const cx = Math.floor(x / cellW);
    const cy = Math.floor(y / cellH);
    return cy * GRID_N + cx;
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    drawingRef.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    addPoint(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawingRef.current) return;
    addPoint(e.clientX, e.clientY);
  };

  const onPointerUp = () => {
    drawingRef.current = false;
  };

  const addPoint = (x: number, y: number) => {
    const cell = pointToCell(x, y);
    if (cell === null || done) return;
    if (!insideCells.has(cell)) {
      if (!wrongCountedRef.current) {
        wrongCountedRef.current = true;
        onWrong();
      }
      return;
    }
    setPainted((prev) => {
      if (prev.has(cell)) return prev;
      const next = new Set(prev);
      next.add(cell);
      const overlap = [...insideCells].filter((c) => next.has(c)).length;
      if (overlap / insideCells.size >= 0.55 && !done) {
        setDone(true);
        setTimeout(onCorrect, 300);
      }
      return next;
    });
  };

  const cellW = 240 / GRID_N;
  const cellH = 280 / GRID_N;

  return (
    <>
      <p className="question-prompt">Trace the {question.digit} with your finger</p>
      <svg
        ref={svgRef}
        className="trace-svg"
        viewBox="0 0 240 280"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {[...insideCells].map((cell) => {
          const cx = cell % GRID_N;
          const cy = Math.floor(cell / GRID_N);
          return (
            <rect
              key={cell}
              x={cx * cellW}
              y={cy * cellH}
              width={cellW + 0.5}
              height={cellH + 0.5}
              fill="#FFE9A8"
              stroke="none"
            />
          );
        })}
        {[...painted].map((cell) => {
          const cx = cell % GRID_N;
          const cy = Math.floor(cell / GRID_N);
          return (
            <rect
              key={`p-${cell}`}
              x={cx * cellW}
              y={cy * cellH}
              width={cellW + 0.5}
              height={cellH + 0.5}
              className="digit-progress"
            />
          );
        })}
        <text
          x="120"
          y="148"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="Fredoka, sans-serif"
          fontWeight="700"
          fontSize="240"
          fill="none"
          stroke="var(--accent, #8B5CF6)"
          strokeWidth="4"
          style={{ pointerEvents: 'none' }}
        >
          {question.digit}
        </text>
      </svg>
      <div style={{ display: 'flex', gap: 12 }}>
        <BigButton
          variant="secondary"
          onClick={() => {
            setPainted(new Set());
            wrongCountedRef.current = false;
          }}
        >
          Start over
        </BigButton>
      </div>
    </>
  );
}
