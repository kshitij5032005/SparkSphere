import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { Header } from '@/components/layout/Header';
import { AppButton as Button } from '@/components/ui/AppButton';
import { AppCard as Card } from '@/components/ui/AppCard';
import { Phone, Mail, User } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { SAMPLE_ATHLETE } from '@/data/mockData';

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);

  const handleGetOtp = () => {
    if (phone.length === 10) {
      setShowOtp(true);
    }
  };

  const handleLogin = () => {
    const role = localStorage.getItem('selected_role') || 'athlete';
    
    // Check if user exists (for demo, always create new profile)
    const existingProfile = localStorage.getItem('sparksphere_profile');
    
    if (existingProfile) {
      setUser({
        id: 'ath123',
        role: role as 'athlete' | 'coach',
        profile: SAMPLE_ATHLETE
      });
      navigate('/dashboard');
    } else {
      setUser({
        id: 'new_user',
        role: role as 'athlete' | 'coach'
      });
      navigate('/profile-setup');
    }
  };

  const handleGuestLogin = () => {
    setUser({
      id: 'guest',
      role: 'athlete',
      isGuest: true
    });
    navigate('/dashboard');
  };

  return (
    <MobileContainer>
      <Header title="Sign In" showBack />
      
      <div className="flex-1 p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
          <p className="text-muted-foreground">Sign in to continue your journey</p>
        </div>

        <Card className="p-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Phone Number</label>
              <div className="flex gap-2">
                <div className="flex items-center px-3 bg-muted rounded-lg">
                  <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                  <span className="text-sm">+91</span>
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="input-base flex-1"
                  maxLength={10}
                />
              </div>
            </div>

            {!showOtp && (
              <Button onClick={handleGetOtp} fullWidth variant="primary">
                Get OTP
              </Button>
            )}

            {showOtp && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block">Enter OTP</label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="000000"
                    className="input-base"
                    maxLength={6}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    OTP sent to +91 {phone}
                  </p>
                </div>

                <Button onClick={handleLogin} fullWidth variant="primary">
                  Continue
                </Button>
              </>
            )}
          </div>
        </Card>

        <div className="text-center space-y-4">
          <button 
            onClick={handleGuestLogin}
            className="text-primary text-sm font-medium"
          >
            Continue as Guest
          </button>
          
          <p className="text-xs text-muted-foreground px-4">
            By continuing you agree to share test results with SAI
          </p>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-4">Or sign in with</p>
          <div className="flex justify-center gap-4">
            <button className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
              <Mail className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </MobileContainer>
  );
};