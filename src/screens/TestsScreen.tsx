import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { AppCard as Card } from '@/components/ui/AppCard';
import { AppButton } from '@/components/ui/AppButton';
import { AppBadge } from '@/components/ui/AppBadge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Activity, 
  Clock, 
  Play, 
  Upload, 
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { TRANSLATIONS, AVAILABLE_TESTS } from '@/data/mockData';

export const TestsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { language, isOnline, pendingUploads } = useApp();
  const t = TRANSLATIONS[language];
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTest, setSelectedTest] = useState<string | null>(null);

  const handleStartTest = (testId: string) => {
    setSelectedTest(testId);
    // Navigate to test recording flow
    navigate(`/test-record/${testId}`);
  };

  const handleRetryUpload = async (uploadId: string) => {
    setIsLoading(true);
    // Simulate retry upload
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <MobileContainer noPadding>
      <Header title={t.tests} showBack={false} />
      
      <div className="flex-1 overflow-y-auto pb-16">
        <div className="p-4 space-y-4">
          {/* Upload Queue Section */}
          {pendingUploads.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">Upload Queue</h3>
                <AppBadge variant="warning">{pendingUploads.length} Pending</AppBadge>
              </div>
              <Card className="p-4 bg-warning/10 border-warning/30">
                {pendingUploads.map((upload) => (
                  <div key={upload.id} className="flex items-center justify-between mb-3 last:mb-0">
                    <div className="flex items-center gap-3">
                      <Upload className="w-5 h-5 text-warning" />
                      <div>
                        <p className="font-medium text-sm">{upload.testType}</p>
                        <p className="text-xs text-muted-foreground">{upload.date}</p>
                      </div>
                    </div>
                    <AppButton
                      size="sm"
                      variant="outline"
                      onClick={() => handleRetryUpload(upload.id)}
                      isLoading={isLoading}
                    >
                      <RefreshCw className="w-4 h-4" />
                      Retry
                    </AppButton>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* Available Tests */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Available Tests</h3>
            <div className="space-y-3">
              {isLoading ? (
                <>
                  <Skeleton className="h-32 w-full rounded-lg" />
                  <Skeleton className="h-32 w-full rounded-lg" />
                  <Skeleton className="h-32 w-full rounded-lg" />
                </>
              ) : (
                AVAILABLE_TESTS.map((test) => (
                  <Card key={test.id} className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-base mb-1">{test.name}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{test.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {test.estimatedTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Activity className="w-3 h-3" />
                            {test.unit}
                          </span>
                        </div>
                      </div>
                      <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                        <Play className="w-8 h-8 text-muted-foreground" />
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <AppButton
                        variant="primary"
                        size="sm"
                        fullWidth
                        onClick={() => handleStartTest(test.id)}
                      >
                        Start Test
                      </AppButton>
                      <AppButton
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/test-instructions/${test.id}`)}
                      >
                        Instructions
                      </AppButton>
                    </div>

                    {/* Benchmarks */}
                    {test.benchmarks && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <div className="flex justify-around text-center">
                          <div>
                            <span className="text-xs text-muted-foreground">Bronze</span>
                            <p className="font-semibold text-bronze">{test.benchmarks.bronze}</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Silver</span>
                            <p className="font-semibold text-silver">{test.benchmarks.silver}</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Gold</span>
                            <p className="font-semibold text-gold">{test.benchmarks.gold}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                ))
              )}
            </div>
          </div>

          {/* Offline Mode Notice */}
          {!isOnline && (
            <Card className="p-4 bg-warning/10 border-warning/30">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-warning" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Offline Mode</p>
                  <p className="text-xs text-muted-foreground">Tests will be saved locally</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
      
      <BottomNav />
    </MobileContainer>
  );
};