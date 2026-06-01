import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import { ToastProvider } from './components/Toast';
import OverpayWidget from './components/OverpayWidget';
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Navbar />
        <AuthModal />
        <Routes>
          <Route path="/"       element={<HomePage />} />
          <Route path="/search" element={<SearchResultsPage />} />
        </Routes>
        <OverpayWidget />
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
