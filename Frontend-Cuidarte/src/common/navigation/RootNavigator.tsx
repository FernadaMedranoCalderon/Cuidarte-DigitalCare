import React from 'react';
import { LoginScreen } from '@/auth/LoginScreen';
import { useAppStore } from '@/store/AppStore';
import { SeniorNavigator } from '@/modules/senior/navigation/SeniorNavigator';
import { FamilyNavigator } from '@/modules/family/navigation/FamilyNavigator';
import { getDemoProfile } from '@/common/utils/demoProfiles';

export function RootNavigator() {
  const { user, setUser } = useAppStore();

  if (!user) {
    return (
      <LoginScreen
        onLogin={(email, _password, role, name) =>
          setUser({
            id: Date.now().toString(),
            email,
            name,
            role,
          })
        }
        onLoadDemo={role => {
          const demo = getDemoProfile(role);
          setUser(demo.user);
          return demo;
        }}
      />
    );
  }

  if (user?.role === 'senior') return <SeniorNavigator />;
  return <FamilyNavigator />;
}
