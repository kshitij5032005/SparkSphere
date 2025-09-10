import React from 'react';
import { ArrowLeft, Bell, Wifi, WifiOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showNotifications?: boolean;
  className?: string;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  showBack = false, 
  showNotifications = false,
  className,
  onBack
}) => {
  const navigate = useNavigate();
  const { isOnline } = useApp();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <header className={cn(
      "h-14 bg-card border-b border-border flex items-center justify-between px-4",
      "sticky top-0 z-50",
      className
    )}>
      <div className="flex items-center gap-3">
        {showBack && (
          <button 
            onClick={handleBack}
            className="p-2 -ml-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        {title && <h1 className="text-lg font-semibold">{title}</h1>}
      </div>
      
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          {isOnline ? (
            <Wifi className="w-4 h-4 text-secondary" />
          ) : (
            <WifiOff className="w-4 h-4 text-muted-foreground" />
          )}
          <div className={cn(
            "w-2 h-2 rounded-full",
            isOnline ? "bg-secondary animate-pulse" : "bg-muted"
          )} />
        </div>
        
        {showNotifications && (
          <button className="p-2 hover:bg-muted rounded-lg transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </button>
        )}
      </div>
    </header>
  );
};