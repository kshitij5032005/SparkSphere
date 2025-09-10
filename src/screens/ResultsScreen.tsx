import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { AppCard as Card } from '@/components/ui/AppCard';
import { AppBadge } from '@/components/ui/AppBadge';
import { AppButton } from '@/components/ui/AppButton';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  TrendingUp, 
  Trophy, 
  Calendar,
  Filter,
  Download,
  Play,
  Share2,
  FileText,
  ChevronRight
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { TRANSLATIONS } from '@/data/mockData';
import { TestResult } from '@/types';

const mockResults: TestResult[] = [
  {
    id: 'r1',
    athleteId: 'ath123',
    testType: 'Vertical Jump',
    score: 48,
    units: 'cm',
    date: '2025-09-09T10:24:00Z',
    verificationStatus: 'verified',
    percentile: 82,
    benchmark: 'silver'
  },
  {
    id: 'r2',
    athleteId: 'ath123',
    testType: 'Shuttle Run',
    score: 9.4,
    units: 'sec',
    date: '2025-09-08T14:30:00Z',
    verificationStatus: 'pending',
    percentile: 75
  },
  {
    id: 'r3',
    athleteId: 'ath123',
    testType: 'Sit-ups',
    score: 42,
    units: 'reps',
    date: '2025-09-07T09:15:00Z',
    verificationStatus: 'verified',
    percentile: 90,
    benchmark: 'gold'
  }
];

export const ResultsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useApp();
  const t = TRANSLATIONS[language];
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'verified' | 'pending'>('all');
  const [selectedResult, setSelectedResult] = useState<string | null>(null);

  const filteredResults = mockResults.filter(result => {
    if (filter === 'all') return true;
    return result.verificationStatus === filter;
  });

  const handleResultClick = (resultId: string) => {
    setSelectedResult(resultId);
    navigate(`/result/${resultId}`);
  };

  const handleShare = (result: TestResult) => {
    // Share functionality
    if (navigator.share) {
      navigator.share({
        title: `My ${result.testType} Result`,
        text: `I scored ${result.score} ${result.units} - Top ${result.percentile}%!`,
        url: window.location.href
      });
    }
  };

  const handleExportPDF = () => {
    // Export to PDF
    console.log('Exporting to PDF...');
  };

  return (
    <MobileContainer noPadding>
      <Header title={t.results} showBack={false} />
      
      <div className="flex-1 overflow-y-auto pb-16">
        <div className="p-4 space-y-4">
          {/* Performance Summary */}
          <Card className="bg-gradient-to-br from-primary to-primary-dark text-white p-6">
            <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <TrendingUp className="w-6 h-6 mx-auto mb-1 text-white/80" />
                <p className="text-2xl font-bold">82%</p>
                <p className="text-xs text-white/70">Percentile</p>
              </div>
              <div className="text-center">
                <Trophy className="w-6 h-6 mx-auto mb-1 text-white/80" />
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-white/70">Gold Badges</p>
              </div>
              <div className="text-center">
                <Calendar className="w-6 h-6 mx-auto mb-1 text-white/80" />
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-white/70">Tests Done</p>
              </div>
            </div>
            <AppButton
              variant="secondary"
              size="sm"
              fullWidth
              className="mt-4 bg-white text-primary"
              onClick={() => navigate('/analytics')}
            >
              View Analytics →
            </AppButton>
          </Card>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <div className="flex gap-2 flex-1 overflow-x-auto">
              {(['all', 'verified', 'pending'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    filter === f 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <button
              onClick={handleExportPDF}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Recent Results</h3>
            {isLoading ? (
              <>
                <Skeleton className="h-24 w-full rounded-lg" />
                <Skeleton className="h-24 w-full rounded-lg" />
                <Skeleton className="h-24 w-full rounded-lg" />
              </>
            ) : (
              filteredResults.map((result) => (
                <Card 
                  key={result.id} 
                  className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleResultClick(result.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{result.testType}</h4>
                        {result.verificationStatus === 'verified' ? (
                          <AppBadge variant="success">Verified</AppBadge>
                        ) : result.verificationStatus === 'pending' ? (
                          <AppBadge variant="warning">Pending</AppBadge>
                        ) : (
                          <AppBadge variant="destructive">Rejected</AppBadge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="font-bold text-lg">
                          {result.score} <span className="text-xs text-muted-foreground">{result.units}</span>
                        </span>
                        {result.percentile && (
                          <span className="text-primary font-medium">
                            Top {result.percentile}%
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(result.date).toLocaleDateString()}
                      </p>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      {result.benchmark && (
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          result.benchmark === 'gold' ? 'bg-gold/20' : 
                          result.benchmark === 'silver' ? 'bg-silver/20' : 
                          'bg-bronze/20'
                        }`}>
                          <Trophy className={`w-4 h-4 ${
                            result.benchmark === 'gold' ? 'text-gold' : 
                            result.benchmark === 'silver' ? 'text-silver' : 
                            'text-bronze'
                          }`} />
                        </div>
                      )}
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="flex gap-2 mt-3 pt-3 border-t border-border">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShare(result);
                      }}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Share2 className="w-3 h-3" />
                      Share
                    </button>
                    {result.videoPath && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Play video
                        }}
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Play className="w-3 h-3" />
                        Watch
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Download certificate
                      }}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      <FileText className="w-3 h-3" />
                      Certificate
                    </button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
      
      <BottomNav />
    </MobileContainer>
  );
};