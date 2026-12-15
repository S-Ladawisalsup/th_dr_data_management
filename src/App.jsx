import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Register from './pages/Register';
import DoctorList from './pages/DoctorList';

export default function App() {
  return (
    <div className="wrapper">
      <Header />
      <main className="content-wrapper">
        <div className="container">
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/doctors" element={<DoctorList />} />
            <Route path="*" element={<Navigate to="/register" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
