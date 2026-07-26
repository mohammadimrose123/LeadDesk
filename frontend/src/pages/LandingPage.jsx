import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { LeadForm } from '../components/LeadForm';
import { Toast } from '../components/Toast';
import { Layers, ShieldCheck, Zap, BarChart3, Users, Mail, Phone, MapPin, ArrowRight, CheckCircle } from 'lucide-react';

export const LandingPage = () => {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Header />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Hero Section */}
      <section id="hero" className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/80 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
            <Zap className="w-3.5 h-3.5 fill-indigo-600 dark:fill-indigo-400" />
            <span>Next-Gen Lead Automation</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1]">
            Capture & Convert Leads with{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 bg-clip-text text-transparent">
              Precision Intelligence
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal">
            Streamline your inbound sales pipeline. LeadDesk Mini provides real-time lead capture, automated status workflows, and high-performance lead analytics for growing enterprise teams.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#lead-form"
              className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 rounded-2xl shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 group"
            >
              Submit Lead Request
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm transition-all text-center"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-b border-slate-200/80 dark:border-slate-800 py-8 text-left">
            <div>
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">99.9%</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Uptime SLA</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">&lt; 100ms</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">API Latency</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">10k+</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Leads Processed</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">JWT 256</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Enterprise Security</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
              Core Capabilities
            </h2>
            <p className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100">
              Everything you need to convert inbound demand
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-200/60 dark:border-slate-800 hover:shadow-lg transition-all">
              <div className="p-3 bg-indigo-600 text-white rounded-2xl w-fit shadow-md shadow-indigo-600/20">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-slate-100">Real-Time Lead Tracking</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Monitor incoming submissions live with instantaneous status toggles between NEW, CONTACTED, and CLOSED.
              </p>
            </div>

            <div className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-200/60 dark:border-slate-800 hover:shadow-lg transition-all">
              <div className="p-3 bg-violet-600 text-white rounded-2xl w-fit shadow-md shadow-violet-600/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-slate-100">Spring Security & JWT</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Bank-grade tokenized authentication ensuring only authorized admin managers access sensitive client inquiry data.
              </p>
            </div>

            <div className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-200/60 dark:border-slate-800 hover:shadow-lg transition-all">
              <div className="p-3 bg-emerald-600 text-white rounded-2xl w-fit shadow-md shadow-emerald-600/20">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-slate-100">Smart Search & Export</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Instant full-text query matching on name, email, or details, with one-click export to CSV for reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                Built for Scalability
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
                Empower your sales team with effortless lead management
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                LeadDesk Mini combines modern React 19 micro-frontend capabilities with a robust Spring Boot 3 Java backend architecture to deliver a seamless experience for managers and prospects alike.
              </p>
              
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>Validation at both client & Bean Validation server layers</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>MySQL persistence with optimistic updates & auto timestamps</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>Docker multi-stage containerization ready for production</span>
                </li>
              </ul>
            </div>

            <div className="p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100">Live Lead Submission Demo</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Fill form below to create a real record</p>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/80 rounded-full">
                  Active Endpoint
                </span>
              </div>
              <div id="lead-form">
                <LeadForm onSuccessToast={showToast} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">Contact Sales & Support</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm">
              Have questions about LeadDesk Mini enterprise deployment? Reach out to our technical team directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-start gap-4">
              <div className="p-3 bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Email Us</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">support@leaddesk-mini.io</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">sales@leaddesk-mini.io</p>
              </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-start gap-4">
              <div className="p-3 bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-400 rounded-xl">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Call Direct</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">+1 (800) 555-LEAD</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Mon-Fri, 9am-6pm EST</p>
              </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-start gap-4">
              <div className="p-3 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 rounded-xl">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Headquarters</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">100 Enterprise Way, Suite 400</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">San Francisco, CA 94107</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
