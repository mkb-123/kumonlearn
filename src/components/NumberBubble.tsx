import { motion, type HTMLMotionProps } from 'framer-motion';

interface Props extends Omit<HTMLMotionProps<'button'>, 'children'> {
  value: number | string;
  filled?: boolean;
  dim?: boolean;
  size?: 'normal' | 'large';
}

export function NumberBubble({
  value,
  filled,
  dim,
  size = 'normal',
  className,
  ...rest
}: Props) {
  return (
    <motion.button
      className={[
        'bubble',
        size === 'large' ? 'large' : '',
        filled ? 'filled' : '',
        dim ? 'dim' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
      {...rest}
    >
      {value}
    </motion.button>
  );
}
