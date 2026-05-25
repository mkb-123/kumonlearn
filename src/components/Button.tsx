import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  accent?: string;
}

export function BigButton({ children, variant = 'primary', accent, style, className, ...rest }: Props) {
  return (
    <motion.button
      className={`big-button ${variant === 'secondary' ? 'secondary' : ''} ${className ?? ''}`}
      style={{ ['--accent' as string]: accent, ...style }}
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
