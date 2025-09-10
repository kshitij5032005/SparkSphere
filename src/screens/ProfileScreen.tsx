import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { AppCard as Card } from '@/components/ui/AppCard';
import { AppBadge } from '@/components/ui/AppBadge';
import { AppButton } from '@/components/ui/AppButton';
import { 
  User, 
  Trophy, 
  Award,
  Settings,
  FileText,
  Shield,
  Users,
  LogOut,
  ChevronRight,
  Edit,
  Camera
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { TRANSLATIONS } from '@/data/mockData';

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, language, setUser } = useApp();
  const t = TRANSLATIONS[language];
  const [isEditing, setIsEditing] = useState(false);

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const handleEditProfile = () => {
    setIsEditing(true);
    navigate('/profile-setup');
  };

  const achievements = [
    { id: 'a1', name: 'First Test', icon: Trophy, earned: true, progress: 100 },
    { id: 'a2', name: 'Consistent Performer', icon: Award, earned: true, progress: 100 },
    { id: 'a3', name: 'Regional Top 10', icon: Shield, earned: false, progress: 75 },
    { id: 'a4', name: 'Community Helper', icon: Users, earned: false, progress: 30 }
  ];

  const menuItems = [
    { icon: FileText, label: 'My Submissions', path: '/submissions', badge: '3' },
    { icon: Trophy, label: 'Achievements', path: '/achievements' },
    { icon: Shield, label: 'Verification Status', path: '/verification', badge: 'Verified' },
    { icon: Users, label: 'My Teams', path: '/teams' },
    { icon: Settings, label: 'Settings', path: '/settings' }
  ];

  return (
    <MobileContainer noPadding>
      <Header title={t.profile} showBack={false} />
      
      <div className="flex-1 overflow-y-auto pb-16">
        <div className="p-4 space-y-4">
          {/* Profile Card */}
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
                  {user?.profile?.avatar ? (
                    <img 
                      src={user.profile.avatar} 
                      alt="Profile" 
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <User className="w-10 h-10 text-muted-foreground" />
                  )}
                </div>
                <button className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Camera className="w-3 h-3 text-primary-foreground" />
                </button>
              </div>
              
              <div className="flex-1">
                <h2 className="text-xl font-bold">{user?.profile?.name || 'Athlete'}</h2>
                <p className="text-sm text-muted-foreground">
                  {user?.profile?.category} • {user?.profile?.sport}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <AppBadge variant="success">Verified</AppBadge>
                  <AppBadge variant="default">{user?.profile?.performanceLevel || 'Silver'}</AppBadge>
                </div>
              </div>
              
              <button onClick={handleEditProfile}>
                <Edit className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">12</p>
                <p className="text-xs text-muted-foreground">Tests</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gold">3</p>
                <p className="text-xs text-muted-foreground">Gold Badges</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-secondary">82%</p>
                <p className="text-xs text-muted-foreground">Percentile</p>
              </div>
            </div>
          </Card>

          {/* Achievements Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Achievements</h3>
              <button
                onClick={() => navigate('/achievements')}
                className="text-sm text-primary"
              >
                View All
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {achievements.slice(0, 4).map(achievement => {
                const Icon = achievement.icon;
                return (
                  <Card key={achievement.id} className="p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        achievement.earned ? 'bg-primary/20' : 'bg-muted'
                      }`}>
                        <Icon className={`w-4 h-4 ${
                          achievement.earned ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                      </div>
                      {achievement.earned && (
                        <AppBadge variant="success" className="text-xs">Earned</AppBadge>
                      )}
                    </div>
                    <p className="text-sm font-medium">{achievement.name}</p>
                    {!achievement.earned && (
                      <div className="mt-2">
                        <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all"
                            style={{ width: `${achievement.progress}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {achievement.progress}% complete
                        </p>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Menu Items */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Account</h3>
            <Card className="overflow-hidden">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={index}
                    onClick={() => navigate(item.path)}
                    className="w-full flex items-center justify-between p-4 hover:bg-muted transition-colors border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <AppBadge variant={item.badge === 'Verified' ? 'success' : 'default'}>
                          {item.badge}
                        </AppBadge>
                      )}
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </button>
                );
              })}
            </Card>
          </div>

          {/* Privacy Settings */}
          <Card className="p-4">
            <h4 className="font-medium mb-3">Privacy</h4>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-sm">Share scores publicly</span>
                <input type="checkbox" className="toggle" defaultChecked />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm">Allow challenges</span>
                <input type="checkbox" className="toggle" defaultChecked />
              </label>
            </div>
          </Card>

          {/* Logout Button */}
          <AppButton
            variant="destructive"
            fullWidth
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </AppButton>
        </div>
      </div>
      
      <BottomNav />
    </MobileContainer>
  );
};