import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FacebookPage from './pages/FacebookPage';
import TikTokPage from './pages/TikTokPage';
import InstagramPage from './pages/InstagramPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import GuidesListPage from './pages/GuidesListPage';
import GuideDetailPage from './pages/GuideDetailPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-[#17211B]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/facebook-downloader" element={<FacebookPage />} />
            <Route path="/tiktok-downloader" element={<TikTokPage />} />
            <Route path="/instagram-downloader" element={<InstagramPage />} />
            <Route path="/guides" element={<GuidesListPage />} />
            <Route path="/guides/:slug" element={<GuideDetailPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
