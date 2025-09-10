import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { AppCard as Card } from '@/components/ui/AppCard';
import { AppBadge } from '@/components/ui/AppBadge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Trophy, 
  Users, 
  MessageCircle, 
  Heart,
  Share2,
  TrendingUp,
  Award,
  ChevronRight,
  Filter
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { TRANSLATIONS } from '@/data/mockData';
import { LeaderboardItem } from '@/types';

const mockLeaderboard: LeaderboardItem[] = [
  { rank: 1, athleteName: 'Anita Sharma', athleteId: 'a1', score: 92, region: 'Kerala', medal: 'gold' },
  { rank: 2, athleteName: 'Rahul Verma', athleteId: 'a2', score: 89, region: 'Maharashtra', medal: 'silver' },
  { rank: 3, athleteName: 'Priya Singh', athleteId: 'a3', score: 87, region: 'Delhi', medal: 'bronze' },
  { rank: 4, athleteName: 'Amit Kumar', athleteId: 'a4', score: 85, region: 'Karnataka' },
  { rank: 5, athleteName: 'Sneha Patel', athleteId: 'a5', score: 83, region: 'Gujarat' }
];

const mockFeed = [
  {
    id: 'f1',
    type: 'achievement',
    user: 'Rahul Verma',
    action: 'earned Gold badge',
    test: 'Vertical Jump',
    time: '2 hours ago',
    likes: 24,
    comments: 5
  },
  {
    id: 'f2',
    type: 'challenge',
    user: 'Community Challenge',
    action: '100 Push-ups Challenge',
    description: 'Complete 100 push-ups this week',
    participants: 156,
    time: '5 hours ago'
  },
  {
    id: 'f3',
    type: 'question',
    user: 'Priya Singh',
    action: 'asked',
    question: 'Best warm-up routine for shuttle run?',
    time: '1 day ago',
    likes: 12,
    comments: 8
  }
];

export const CommunityScreen: React.FC = () => {
  const navigate = useNavigate();
  const { language, user } = useApp();
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'feed' | 'leaderboard' | 'challenges'>('feed');
  const [leaderboardFilter, setLeaderboardFilter] = useState<'global' | 'state' | 'district'>('global');
  const [isLoading, setIsLoading] = useState(false);

  const handleChallengeClick = (challengeId: string) => {
    navigate(`/challenge/${challengeId}`);
  };

  const handleProfileClick = (athleteId: string) => {
    navigate(`/athlete/${athleteId}`);
  };

  return (
    <MobileContainer noPadding>
      <Header title={t.community} showBack={false} />
      
      <div className="flex-1 overflow-y-auto pb-16">
        {/* Tab Navigation */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="flex justify-around p-2">
            {(['feed', 'leaderboard', 'challenges'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                  activeTab === tab 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Feed Tab */}
          {activeTab === 'feed' && (
            <div className="space-y-3">
              {isLoading ? (
                <>
                  <Skeleton className="h-32 w-full rounded-lg" />
                  <Skeleton className="h-32 w-full rounded-lg" />
                  <Skeleton className="h-32 w-full rounded-lg" />
                </>
              ) : (
                mockFeed.map(item => (
                  <Card key={item.id} className="p-4">
                    {item.type === 'achievement' && (
                      <>
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                              <Trophy className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">
                                <span className="text-primary">{item.user}</span> {item.action}
                              </p>
                              <p className="text-sm text-muted-foreground">{item.test} • {item.time}</p>
                            </div>
                          </div>
                          <AppBadge variant="success">New</AppBadge>
                        </div>
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <Heart className="w-4 h-4" />
                            {item.likes}
                          </button>
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <MessageCircle className="w-4 h-4" />
                            {item.comments}
                          </button>
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <Share2 className="w-4 h-4" />
                            Share
                          </button>
                        </div>
                      </>
                    )}

                    {item.type === 'challenge' && (
                      <div
                        onClick={() => handleChallengeClick(item.id)}
                        className="cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                              <Award className="w-5 h-5 text-secondary" />
                            </div>
                            <div>
                              <p className="font-medium text-secondary">{item.user}</p>
                              <p className="font-semibold">{item.action}</p>
                              <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{item.time}</span>
                          <span className="text-sm font-medium text-primary">
                            {item.participants} participants
                          </span>
                        </div>
                      </div>
                    )}

                    {item.type === 'question' && (
                      <>
                        <div className="mb-3">
                          <p className="text-sm text-muted-foreground mb-1">
                            {item.user} {item.action}
                          </p>
                          <p className="font-medium">{item.question}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <Heart className="w-4 h-4" />
                            {item.likes}
                          </button>
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <MessageCircle className="w-4 h-4" />
                            {item.comments} answers
                          </button>
                          <span className="text-xs text-muted-foreground ml-auto">{item.time}</span>
                        </div>
                      </>
                    )}
                  </Card>
                ))
              )}
            </div>
          )}

          {/* Leaderboard Tab */}
          {activeTab === 'leaderboard' && (
            <div className="space-y-4">
              {/* Filters */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <div className="flex gap-2 flex-1">
                  {(['global', 'state', 'district'] as const).map(filter => (
                    <button
                      key={filter}
                      onClick={() => setLeaderboardFilter(filter)}
                      className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-all ${
                        leaderboardFilter === filter
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* Your Rank Card */}
              <Card className="bg-gradient-to-br from-primary to-primary-dark text-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/80">Your Rank</p>
                    <p className="text-3xl font-bold">#12</p>
                    <p className="text-sm text-white/80">Top 15% • {user?.profile?.region?.state || 'Maharashtra'}</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                </div>
              </Card>

              {/* Leaderboard List */}
              <div className="space-y-2">
                {isLoading ? (
                  <>
                    <Skeleton className="h-16 w-full rounded-lg" />
                    <Skeleton className="h-16 w-full rounded-lg" />
                    <Skeleton className="h-16 w-full rounded-lg" />
                  </>
                ) : (
                  mockLeaderboard.map(item => (
                    <Card
                      key={item.athleteId}
                      className="p-3 cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleProfileClick(item.athleteId)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          item.rank === 1 ? 'bg-gold text-white' :
                          item.rank === 2 ? 'bg-silver text-white' :
                          item.rank === 3 ? 'bg-bronze text-white' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {item.rank}
                        </div>
                        
                        <div className="w-10 h-10 bg-muted rounded-full" />
                        
                        <div className="flex-1">
                          <p className="font-medium">{item.athleteName}</p>
                          <p className="text-xs text-muted-foreground">{item.region}</p>
                        </div>
                        
                        <div className="text-right">
                          <p className="font-bold text-lg">{item.score}</p>
                          {item.medal && (
                            <Trophy className={`w-4 h-4 ml-auto ${
                              item.medal === 'gold' ? 'text-gold' :
                              item.medal === 'silver' ? 'text-silver' :
                              'text-bronze'
                            }`} />
                          )}
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Challenges Tab */}
          {activeTab === 'challenges' && (
            <div className="space-y-3">
              <Card className="p-4 bg-gradient-to-br from-secondary to-secondary-dark text-white">
                <h3 className="font-semibold text-lg mb-2">Weekly Challenge</h3>
                <p className="text-sm text-white/80 mb-3">Complete 5 different tests this week</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">234 joined</span>
                  </div>
                  <button className="bg-white text-secondary px-4 py-1 rounded-full text-sm font-medium">
                    Join Now
                  </button>
                </div>
              </Card>

              {['Sprint Challenge', 'Endurance Test', 'Strength Builder'].map((challenge, idx) => (
                <Card key={idx} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{challenge}</h4>
                      <p className="text-sm text-muted-foreground">Ends in 3 days</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <BottomNav />
    </MobileContainer>
  );
};