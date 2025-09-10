import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileContainer } from '@/components/layout/MobileContainer';
import { AppCard as Card } from '@/components/ui/AppCard';
import { User, Users, Shield } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

const roles = [
  {
    id: 'athlete',
    title: 'Athlete',
    description: 'Record tests and track performance',
    icon: User,
    color: 'text-primary'
  },
  {
    id: 'coach',
    title: 'Coach',
    description: 'Train and monitor athletes',
    icon: Users,
    color: 'text-secondary'
  },
  {
    id: 'official',
    title: 'Official',
    description: 'Verify and approve submissions',
    icon: Shield,
    color: 'text-warning'
  }
];

export const RoleSelectionScreen: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();

  const handleRoleSelect = (role: string) => {
    if (role === 'official') {
      // For demo, go directly to admin dashboard
      setUser({
        id: 'official001',
        role: 'official'
      });
      navigate('/admin');
    } else {
      // For athlete/coach, go to login
      localStorage.setItem('selected_role', role);
      navigate('/login');
    }
  };

  return (
    <MobileContainer>
      <div className="flex-1 p-6">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold mb-2">Choose Your Role</h1>
          <p className="text-muted-foreground">Select how you'll use Sparksphere</p>
        </div>

        <div className="space-y-4">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                className="p-6 hover:border-primary transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full bg-muted flex items-center justify-center ${role.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{role.title}</h3>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </MobileContainer>
  );
};