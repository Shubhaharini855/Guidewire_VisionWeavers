import { useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import LoginPage from './pages/Login.jsx';
import ProfilePage from './pages/Profile.jsx';
import DashboardPage from './pages/Dashboard.jsx';
import PolicyPage from './pages/Policy.jsx';
import PremiumPage from './pages/Premium.jsx';
import ActivityPage from './pages/Activity.jsx';
import TriggersPage from './pages/Triggers.jsx';
import ClaimsPage from './pages/Claims.jsx';
import NotificationsPage from './pages/Notifications.jsx';
import ChatbotPage from './pages/Chatbot.jsx';
import SettingsPage from './pages/Settings.jsx';

const MENU_ITEMS = [
  { path: '/', label: 'Dashboard' },
  { path: '/profile', label: 'Profile' },
  { path: '/policy', label: 'Policy' },
  { path: '/premium', label: 'Premium' },
  { path: '/activity', label: 'Activity' },
  { path: '/triggers', label: 'Triggers' },
  { path: '/claims', label: 'Claims' },
  { path: '/notifications', label: 'Notifications' },
  { path: '/chatbot', label: 'Chatbot' },
  { path: '/settings', label: 'Settings' },
];

function Layout({ children, token, onLogout }) {
  return (
    <div className="app-shell">
      <div className="app-header">
        <div className="brand">Gig Shield</div>
        {token ? <button className="logout-button" onClick={onLogout}>Logout</button> : null}
      </div>
      <div className="app-body">
        {token ? (
          <nav className="app-nav">
            {MENU_ITEMS.map((item) => (
              <NavLink key={item.path} to={item.path} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        ) : null}
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}

function AppRoutes({ token, setToken, user, setUser, onLogout }) {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage setToken={setToken} setUser={setUser} />} />
      <Route path="/" element={token ? <DashboardPage token={token} user={user} /> : <Navigate to="/login" />} />
      <Route path="/profile" element={token ? <ProfilePage token={token} /> : <Navigate to="/login" />} />
      <Route path="/policy" element={token ? <PolicyPage token={token} /> : <Navigate to="/login" />} />
      <Route path="/premium" element={token ? <PremiumPage token={token} /> : <Navigate to="/login" />} />
      <Route path="/activity" element={token ? <ActivityPage /> : <Navigate to="/login" />} />
      <Route path="/triggers" element={token ? <TriggersPage /> : <Navigate to="/login" />} />
      <Route path="/claims" element={token ? <ClaimsPage /> : <Navigate to="/login" />} />
      <Route path="/notifications" element={token ? <NotificationsPage token={token} /> : <Navigate to="/login" />} />
      <Route path="/chatbot" element={token ? <ChatbotPage /> : <Navigate to="/login" />} />
      <Route path="/settings" element={token ? <SettingsPage /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to={token ? '/' : '/login'} />} />
    </Routes>
  );
}

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Layout token={token} onLogout={logout}>
        <AppRoutes token={token} setToken={setToken} user={user} setUser={setUser} onLogout={logout} />
      </Layout>
    </BrowserRouter>
  );
}

export default App;
