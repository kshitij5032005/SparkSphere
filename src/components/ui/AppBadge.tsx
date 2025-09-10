import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'bronze' | 'silver' | 'gold';
  className?: string;
}

export const AppBadge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default',
  className 
}) => {
  const variants = {
    default: 'bg-muted text-muted-foreground',
    success: 'bg-secondary/20 text-secondary border-secondary/30',
    warning: 'bg-warning/20 text-warning border-warning/30',
    destructive: 'bg-destructive/20 text-destructive border-destructive/30',
    bronze: 'bg-bronze/20 text-bronze border-bronze/30',
    silver: 'bg-silver/20 text-foreground border-silver/30',
    gold: 'bg-gold/20 text-gold border-gold/30'
  };

  return (
    <span className={cn(
      'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};