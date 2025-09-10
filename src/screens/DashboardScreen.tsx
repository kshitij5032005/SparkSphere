import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { AppCard as Card } from '@/components/ui/AppCard';
import { AppBadge } from '@/components/ui/AppBadge';
import { Activity, Trophy, Target, Upload, TrendingUp, Users } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { TRANSLATIONS, SAMPLE_ATHLETE } from '@/data/mockData';

export const DashboardScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, language, isOnline, pendingUploads } = useApp();
  const t = TRANSLATIONS[language];

  const stats = [
    { label: 'Tests Completed', value: '12', icon: Activity, color: 'text-primary' },
    { label: 'Best Percentile', value: '82%', icon: Trophy, color: 'text-secondary' },
    { label: 'Current Level', value: 'Silver', icon: Target, color: 'text-silver' },
    { label: 'Pending Uploads', value: pendingUploads.length.toString(), icon: Upload, color: 'text-warning' }
  ];

  return (
    <MobileContainer noPadding>
      <Header title={`${t.welcome}, ${user?.profile?.name || 'Athlete'}`} showNotifications />
      
      <div className="flex-1 overflow-y-auto pb-16">
        <div className="p-4 space-y-4">
          {/* Hero Card */}
          <Card className="bg-gradient-to-br from-primary to-primary-dark text-white p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold mb-1">Start Fitness Test</h2>
                <p className="text-white/80 text-sm">Record and verify your performance</p>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Activity className="w-8 h-8 text-white" />
              </div>
            </div>
            <button 
              onClick={() => navigate('/tests')}
              className="w-full bg-white text-primary py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
            >
              Begin Assessment →
            </button>
          </Card>

          {/* Performance Overview */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Performance Overview</h3>
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                const handleStatClick = () => {
                  if (stat.label === 'Tests Completed') navigate('/results');
                  else if (stat.label === 'Best Percentile') navigate('/results');
                  else if (stat.label === 'Current Level') navigate('/profile');
                  else if (stat.label === 'Pending Uploads') navigate('/tests');
                };
                
                return (
                  <Card 
                    key={index} 
                    className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                    onClick={handleStatClick}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                      {stat.label === 'Pending Uploads' && pendingUploads.length > 0 && (
                        <AppBadge variant="warning">Sync</AppBadge>
                      )}
                    </div>
                    <div className="text-2xl font-bold mb-1">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Trophy, label: 'Leaderboard', path: '/community', color: 'bg-gold/20 text-gold' },
                { icon: TrendingUp, label: 'My Results', path: '/results', color: 'bg-primary/20 text-primary' },
                { icon: Users, label: 'Community', path: '/community', color: 'bg-secondary/20 text-secondary' }
              ].map((action, index) => {
                const Icon = action.icon;
                return (
                  <button
                    key={index}
                    onClick={() => {
                      if (action.label === 'Leaderboard') {
                        navigate('/community');
                        // Set leaderboard tab active - would need to pass state or use context
                      } else {
                        navigate(action.path);
                      }
                    }}
                    className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${action.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium">{action.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
            <Card className="p-4 space-y-3">
              <div 
                className="flex items-center justify-between cursor-pointer hover:bg-muted/50 -m-2 p-2 rounded-lg transition-colors"
                onClick={() => navigate('/result/r345')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="font-medium">Vertical Jump Test</p>
                    <p className="text-xs text-muted-foreground">48 cm • Top 25%</p>
                  </div>
                </div>
                <AppBadge variant="success">Verified</AppBadge>
              </div>
              
              <div 
                className="flex items-center justify-between cursor-pointer hover:bg-muted/50 -m-2 p-2 rounded-lg transition-colors"
                onClick={() => navigate('/result/r346')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-warning/20 rounded-full flex items-center justify-center">
                    <Activity className="w-5 h-5 text-warning" />
                  </div>
                  <div>
                    <p className="font-medium">Shuttle Run</p>
                    <p className="text-xs text-muted-foreground">9.4 sec • Pending review</p>
                  </div>
                </div>
                <AppBadge variant="warning">Pending</AppBadge>
              </div>
            </Card>
          </div>

          {/* Sync Status */}
          {!isOnline && (
            <Card className="p-4 bg-warning/10 border-warning/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Offline Mode</p>
                  <p className="text-xs text-muted-foreground">{pendingUploads.length} results queued</p>
                </div>
                <button className="text-primary text-sm font-medium">
                  Sync When Online
                </button>
              </div>
            </Card>
          )}
        </div>
      </div>
      
      <BottomNav />
    </MobileContainer>
  );
};