import React from 'react';
import { cn } from '@/lib/utils';

interface MobileContainerProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const MobileContainer: React.FC<MobileContainerProps> = ({ 
  children, 
  className,
  noPadding = false 
}) => {
  return (
    <div className={cn(
      "min-h-screen bg-background flex flex-col max-w-md mx-auto relative",
      "shadow-xl",
      !noPadding && "safe-top safe-bottom",
      className
    )}>
      {children}
    </div>
  );
};