'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MorphingValueProps {
  value: number;
  prefix?: string;
}

export function MorphingValue({ value, prefix = '₹' }: MorphingValueProps) {
  const [prev, setPrev] = useState(value);
  const [current, setCurrent] = useState(value);
  const [dir, setDir] = useState<'up' | 'down'>('up');

  useEffect(() => {
    setDir(value >= prev ? 'up' : 'down');
    setPrev(current);
    setCurrent(value);
  }, [value, prev, current]);

  const color = dir === 'up' ? '#10b981' : '#ef4444';

  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={current}
        initial={{ y: dir === 'up' ? 20 : -20, opacity: 0, color }}
        animate={{ y: 0, opacity: 1, color: 'inherit', transition: { duration: 0.4, ease: 'backOut' } }}
        exit={{ y: dir === 'up' ? -20 : 20, opacity: 0 }}
        style={{ display: 'inline-block' }}
      >
        {prefix}{current.toLocaleString('en-IN')}
      </motion.span>
    </AnimatePresence>
  );
}