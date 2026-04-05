'use client';
import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export function GlassButton({ className, variant = 'primary', size = 'md', children, onClick, type = 'button' }: GlassButtonProps) {
  const variants = {
    primary: 'bg-gradient-to-r from-purple-500 to-blue-500 text-white',
    secondary: 'bg-white/10 border border-white/20 text-white hover:bg-white/20',
    danger: 'bg-red-500/80 text-white hover:bg-red-500',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      className={cn(
        'rounded-xl font-semibold transition-all duration-200 backdrop-blur-md',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </motion.button>
  );
}
