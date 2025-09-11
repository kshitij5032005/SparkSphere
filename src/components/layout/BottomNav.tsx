import React from 'react';
import { Home, Activity, Trophy, Users, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { TRANSLATIONS } from '@/data/mockData';
import { useApp } from '@/contexts/AppContext';

const navItems = [
  { icon: Home, label: 'home', path: '/dashboard' },
  { icon: Activity, label: 'tests', path: '/tests' },
  { icon: Trophy, label: 'results', path: '/results' },
  { icon: Users, label: 'community', path: '/community' },
  { icon: User, label: 'profile', path: '/profile' },
];

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { language } = useApp();
  const t = TRANSLATIONS[language];

  return (
 <nav className="fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border flex items-center justify-around px-2 z-30">
   {navItems.map((item) => {
  const Icon = item.icon;
  const isActive =
    item.path === '/dashboard'
      ? location.pathname === '/' || location.pathname.startsWith('/dashboard')
      : location.pathname.startsWith(item.path);

  return (
    <button
      key={item.path}
      onClick={() => navigate(item.path)}
      className={cn(
        "flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all",
        "hover:bg-muted",
        isActive && "text-primary"
      )}
    >
      <Icon
        className={cn(
          "w-5 h-5 mb-1",
          isActive ? "text-primary" : "text-muted-foreground"
        )}
      />
      {isActive && (
        <span className="text-xs font-medium animate-fade-in">
          {t[item.label as keyof typeof t]}
        </span>
      )}
    </button>
  );
})}

    </nav>
  );
};