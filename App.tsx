import React, { useState } from 'react';
import './global.css'; // NativeWind v4 requirement
import OnboardingScreen from './src/screens/OnboardingScreen';
import SignInScreen from './src/screens/SignInScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import HomeScreen from './src/screens/HomeScreen';
import OrdersScreen from './src/screens/OrdersScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'onboarding' | 'signin' | 'signup' | 'home' | 'orders'>('onboarding');

  return (
    <>
      {currentScreen === 'onboarding' && (
        <OnboardingScreen onComplete={() => setCurrentScreen('signin')} />
      )}
      {currentScreen === 'signin' && (
        <SignInScreen 
          onBack={() => setCurrentScreen('onboarding')} 
          onSignUp={() => setCurrentScreen('signup')}
          onSignIn={() => setCurrentScreen('home')}
        />
      )}
      {currentScreen === 'signup' && (
        <SignUpScreen 
          onBack={() => setCurrentScreen('signin')} 
          onComplete={() => setCurrentScreen('home')}
        />
      )}
      {currentScreen === 'home' && (
        <HomeScreen onNavigate={(screen) => setCurrentScreen(screen as any)} />
      )}
      {currentScreen === 'orders' && (
        <OrdersScreen onNavigate={(screen) => setCurrentScreen(screen as any)} />
      )}
    </>
  );
}
