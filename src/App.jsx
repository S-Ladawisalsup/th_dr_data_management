import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Register from './pages/Register';
import DoctorList from './pages/DoctorList';
import LoggedOut from './pages/LoggedOut';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(true);

  if (!loggedIn) return <LoggedOut onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="wrapper">
      <Header onLogout={() => setLoggedIn(false)} />
      <main className="content-wrapper">
        <div className="container">
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/doctors" element={<DoctorList />} />
            <Route path="*" element={<Navigate to="/register" replace />} />
          </Routes>
        </div>
      </main>
      <footer className="main-footer">
        <div className="container">
          <span className="pull-right hidden-xs"><b>Version</b> 0.1.0 (mockup)</span>
          <strong>© 2026 โรงพยาบาลธารใจ</strong> (โรงพยาบาลสมมติ) สงวนลิขสิทธิ์
        </div>
      </footer>
    </div>
  );
}
