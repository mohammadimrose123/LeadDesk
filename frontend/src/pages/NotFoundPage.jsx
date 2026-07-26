import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AlertCircle, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Header />

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-rose-100 dark:bg-rose-950/80 rounded-3xl flex items-center justify-center mx-auto mb-6 text-rose-600 dark:text-rose-400 shadow-lg shadow-rose-500/10">
            <AlertCircle className="w-8 h-8" />
          </div>
          
          <h1 className="text-6xl font-extrabold text-slate-900 dark:text-slate-100">404</h1>
          <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-200">Page Not Found</h2>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            The page or lead resource you are looking for might have been removed, renamed, or is temporarily unavailable.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
