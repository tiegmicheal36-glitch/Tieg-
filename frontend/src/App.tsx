import { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { AdminScreen } from './screens/AdminScreen';
import { AuthScreen } from './screens/AuthScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LearningScreen } from './screens/LearningScreen';
import { ModuleScreen } from './screens/ModuleScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SplashScreen } from './screens/SplashScreen';
import { StatusScreen } from './screens/StatusScreen';
import { clearSession, currentUser, type User } from './services/api';

export default function App() {
  const [booting, setBooting] = useState(true);
  const [user, setUser] = useState<User | null>(() => currentUser());

  useEffect(() => {
    const timer = window.setTimeout(() => setBooting(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener('mzc:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('mzc:unauthorized', handleUnauthorized);
  }, []);

  function signOut() {
    clearSession();
    setUser(null);
  }

  if (booting) return <SplashScreen />;

  return (
    <HashRouter>
      {user ? (
        <Routes>
          <Route element={<AppShell user={user} onSignOut={signOut} />}>
            <Route index element={<HomeScreen user={user} />} />
            <Route path="learn" element={<LearningScreen />} />
            <Route path="module/:slug" element={<ModuleScreen user={user} />} />
            <Route path="community" element={<ModuleScreen user={user} />} />
            <Route path="broadcast" element={<ModuleScreen user={user} />} />
            <Route path="profile" element={<ProfileScreen user={user} />} />
            <Route path="notifications" element={<StatusScreen title="Notifications" endpoint="notifications" />} />
            <Route
              path="admin"
              element={user.role === 'ADMIN' || user.role === 'MAIN_ADMIN' ? <AdminScreen user={user} /> : <Navigate to="/" replace />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      ) : (
        <AuthScreen onAuthenticated={setUser} />
      )}
    </HashRouter>
  );
}
