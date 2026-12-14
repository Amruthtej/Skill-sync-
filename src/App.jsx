import React, { useState } from 'react';
import AuthLayout from './components/AuthLayout';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import AuthSuccessCard from './components/AuthSuccessCard';
import { getActiveSession, logoutStudent } from './services/authService';

export default function App() {
  const [authMode, setAuthMode] = useState('login');
  const [authenticatedStudent, setAuthenticatedStudent] = useState(() => getActiveSession());
  const [bannerMessage, setBannerMessage] = useState('');

  const handleAuthSuccess = (studentProfile, message) => {
    setAuthenticatedStudent(studentProfile);
    setBannerMessage(message);
  };

  const handleLogout = () => {
    logoutStudent();
    setAuthenticatedStudent(null);
    setBannerMessage('');
    setAuthMode('login');
  };

  return (
    <AuthLayout
      activeMode={authMode}
      onModeChange={setAuthMode}
      isAuthenticated={Boolean(authenticatedStudent)}
    >
      {authenticatedStudent ? (
        <AuthSuccessCard
          student={authenticatedStudent}
          bannerMessage={
            bannerMessage ||
            `Signed in as ${authenticatedStudent.fullName}.`
          }
          onLogout={handleLogout}
        />
      ) : authMode === 'login' ? (
        <LoginForm
          onSuccess={handleAuthSuccess}
          onSwitchToRegister={() => setAuthMode('register')}
        />
      ) : (
        <RegisterForm
          onSuccess={handleAuthSuccess}
          onSwitchToLogin={() => setAuthMode('login')}
        />
      )}
    </AuthLayout>
  );
}
