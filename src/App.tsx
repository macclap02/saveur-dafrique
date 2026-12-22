import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SplashScreen } from './components/SplashScreen';
import { AppLayout } from './layouts/AppLayout';
import { HomePage } from './pages/HomePage';
import { RecipeDetail } from './pages/RecipeDetail';
import { SearchPage } from './pages/SearchPage';
import { IngredientsGlossary } from './pages/IngredientsGlossary';
import { RecipesListPage } from './pages/RecipesListPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AuthCallbackPage } from './pages/AuthCallbackPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { HealthySeasoningPage } from './pages/HealthySeasoningPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { PartnersPage } from './pages/PartnersPage';
import { AboutContactPage } from './pages/AboutContactPage';
import { AuthProvider } from './context/AuthContext';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashFinish = useCallback(() => setShowSplash(false), []);

  return (
    <AuthProvider>
      <SplashScreen visible={showSplash} onFinish={handleSplashFinish} />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/recipes" element={<RecipesListPage />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/ingredients" element={<IngredientsGlossary />} />
            <Route path="/healthy-seasoning" element={<HealthySeasoningPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/about" element={<AboutContactPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/auth/callback" element={<AuthCallbackPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
