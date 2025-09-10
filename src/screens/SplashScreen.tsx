import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { Activity } from 'lucide-react';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenOnboarding = localStorage.getItem('sparksphere_onboarding_complete');
      if (hasSeenOnboarding) {
        const user = localStorage.getItem('sparksphere_user');
        if (user) {
          navigate('/dashboard');
        } else {
          navigate('/login');
        }
      } else {
        navigate('/onboarding');
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <MobileContainer className="flex items-center justify-center bg-gradient-to-br from-primary to-primary-dark">
      <div className="text-center animate-scale-in">
        <div className="mb-6 flex justify-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl">
            <Activity className="w-12 h-12 text-primary" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Sparksphere</h1>
        <p className="text-white/80 text-sm">Discovering Tomorrow's Champions</p>
        <div className="mt-8">
          <p className="text-white/60 text-xs animate-pulse">Preparing your coaching kit...</p>
        </div>
      </div>
    </MobileContainer>
  );
};