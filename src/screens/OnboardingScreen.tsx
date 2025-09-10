import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { AppButton as Button } from '@/components/ui/AppButton';
import { Camera, Upload, Award, ChevronRight } from 'lucide-react';

const slides = [
  {
    icon: Award,
    title: 'Record Tests. Get Verified.',
    description: 'Perform standardized fitness tests and get official verification from Sports Authority of India',
    image: '🏆'
  },
  {
    icon: Camera,
    title: 'Guide → Record → Verify → Upload',
    description: 'Follow guided instructions, record your performance, get AI analysis, and submit for verification',
    image: '📹'
  },
  {
    icon: Upload,
    title: 'We need camera & storage access',
    description: 'To record tests and save results locally, we need permissions to use your camera and storage',
    image: '📱'
  }
];

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      localStorage.setItem('sparksphere_onboarding_complete', 'true');
      navigate('/role-selection');
    }
  };

  const handleSkip = () => {
    localStorage.setItem('sparksphere_onboarding_complete', 'true');
    navigate('/role-selection');
  };

  const current = slides[currentSlide];
  const Icon = current.icon;

  return (
    <MobileContainer className="bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="flex-1 flex flex-col justify-between p-6">
        <div className="flex justify-end">
          <button
            onClick={handleSkip}
            className="text-muted-foreground text-sm"
          >
            Skip
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
          <div className="text-6xl mb-6">{current.image}</div>
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
            <Icon className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-center mb-4">{current.title}</h2>
          <p className="text-muted-foreground text-center max-w-xs">
            {current.description}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex justify-center gap-2 mb-6">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'w-8 bg-primary'
                    : 'w-2 bg-muted'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={handleNext}
            variant="primary"
            fullWidth
            size="lg"
            className="flex items-center justify-center gap-2"
          >
            {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </MobileContainer>
  );
};