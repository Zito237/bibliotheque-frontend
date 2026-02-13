import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';

// Composants de routes protégées
import PrivateRoute from './components/common/PrivateRoute';
import AdminRoute from './components/common/AdminRoute';
import BibliothecaireRoute from './components/common/BibliothecaireRoute';

// Layout
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import Footer from './components/common/Footer';

// Pages d'authentification
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import ForgotPasswordPage from './pages/ForgotPassword';
import ResetPasswordPage from './pages/ResetPassword';
import ProfilePage from './pages/Profile';

// Pages principales
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';

// Livres
import LivresPage from './pages/livres/LivresPage';
import LivreCreatePage from './pages/livres/LivreCreatePage';
import LivreEditPage from './pages/livres/LivreEditPage';
import LivreDetailPage from './pages/livres/LivreDetailPage';

// Membres
import MembresPage from './pages/membres/MembresPage';
import MembreCreatePage from './pages/membres/MembreCreatePage';
import MembreEditPage from './pages/membres/MembreEditPage';
import MembreDetailPage from './pages/membres/MembreDetailPage';

// Emprunts
import EmpruntsPage from './pages/emprunts/EmpruntsPage';
import EmpruntCreatePage from './pages/emprunts/EmpruntCreatePage';
import EmpruntsEnRetardPage from './pages/emprunts/EmpruntsEnRetardPage';

// Réservations
import ReservationsPage from './pages/reservations/ReservationsPage';
import ReservationCreatePage from './pages/reservations/ReservationCreatePage';

import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <NotificationProvider>
            <div className="app">
              <Navbar />
              <div className="app-container">
                <Sidebar />
                <main className="main-content">
                  <Routes>
                    {/* Routes publiques */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                    <Route path="/reset-password" element={<ResetPasswordPage />} />
                    
                    {/* Routes protégées */}
                    <Route path="/" element={
                      <PrivateRoute>
                        <Dashboard />
                      </PrivateRoute>
                    } />
                    
                    <Route path="/profile" element={
                      <PrivateRoute>
                        <ProfilePage />
                      </PrivateRoute>
                    } />
                    
                    {/* Livres */}
                    <Route path="/livres" element={
                      <PrivateRoute>
                        <LivresPage />
                      </PrivateRoute>
                    } />
                    
                    <Route path="/livres/nouveau" element={
                      <BibliothecaireRoute>
                        <LivreCreatePage />
                      </BibliothecaireRoute>
                    } />
                    
                    <Route path="/livres/:id/modifier" element={
                      <BibliothecaireRoute>
                        <LivreEditPage />
                      </BibliothecaireRoute>
                    } />
                    
                    <Route path="/livres/:id" element={
                      <PrivateRoute>
                        <LivreDetailPage />
                      </PrivateRoute>
                    } />
                    
                    {/* Membres */}
                    <Route path="/membres" element={
                      <BibliothecaireRoute>
                        <MembresPage />
                      </BibliothecaireRoute>
                    } />
                    
                    <Route path="/membres/nouveau" element={
                      <BibliothecaireRoute>
                        <MembreCreatePage />
                      </BibliothecaireRoute>
                    } />
                    
                    <Route path="/membres/:id/modifier" element={
                      <BibliothecaireRoute>
                        <MembreEditPage />
                      </BibliothecaireRoute>
                    } />
                    
                    <Route path="/membres/:id" element={
                      <BibliothecaireRoute>
                        <MembreDetailPage />
                      </BibliothecaireRoute>
                    } />
                    
                    {/* Emprunts */}
                    <Route path="/emprunts" element={
                      <BibliothecaireRoute>
                        <EmpruntsPage />
                      </BibliothecaireRoute>
                    } />
                    
                    <Route path="/emprunts/nouveau" element={
                      <BibliothecaireRoute>
                        <EmpruntCreatePage />
                      </BibliothecaireRoute>
                    } />
                    
                    <Route path="/emprunts/en-retard" element={
                      <BibliothecaireRoute>
                        <EmpruntsEnRetardPage />
                      </BibliothecaireRoute>
                    } />
                    
                    {/* Réservations */}
                    <Route path="/reservations" element={
                      <PrivateRoute>
                        <ReservationsPage />
                      </PrivateRoute>
                    } />
                    
                    <Route path="/reservations/nouveau" element={
                      <PrivateRoute>
                        <ReservationCreatePage />
                      </PrivateRoute>
                    } />
                    
                    {/* Routes Admin uniquement */}
                    <Route path="/admin/*" element={
                      <AdminRoute>
                        <div>Pages Admin</div>
                      </AdminRoute>
                    } />
                    
                    {/* 404 */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
              </div>
              <Footer />
              <Toaster position="top-right" />
            </div>
          </NotificationProvider>
        </AppProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;