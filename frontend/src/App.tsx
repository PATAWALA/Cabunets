import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthProvider';
import PublicLayout from './layout/public/PublicLayout';
import LoginPage from './pages/auth/LoginPage';
import VendeurRegister from './pages/auth/VendeurRegister';
import VendeursPage from './pages/vendeur/VendeursPage';
import HomePage from './pages/HomePage';
import VendeurProfilePage from './pages/vendeur/ProfilePage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import TermsPage from './pages/public/TermsPage';
import NotFoundPage from './pages/public/NotFoundPage';
import AdminNav from './navigation/AdminNav';
import VendeurNav from './navigation/VendeurNav';

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="vendeurs" element={<VendeursPage />} />
          <Route path="vendeurs/:id" element={<VendeurProfilePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register/vendeur" element={<VendeurRegister />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        
        {/* Routes Admin */}
        <Route path="/admin/*" element={<AdminNav />} />
        
        {/* Routes Vendeur */}
        <Route path="/vendeur/*" element={<VendeurNav />} />
        
        {/* Route 404 globale */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;