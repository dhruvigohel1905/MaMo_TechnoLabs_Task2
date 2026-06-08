import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative min-h-screen bg-[#0b0f19] text-[#f3f4f6] flex flex-col justify-between overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-700/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-indigo-700/10 rounded-full blur-[130px] animate-pulse-slower pointer-events-none"></div>

      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-6 py-20 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary-500/30 bg-primary-950/20 text-primary-400 text-xs font-semibold uppercase tracking-wider mb-8">
          <svg className="w-4 h-4 animate-spin text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
          AI-Powered Workflows
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight font-sans leading-tight">
          Create Standout Resumes
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-indigo-300 to-indigo-500">
            Powered by AI
          </span>
        </h1>

        <p className="mt-6 text-base md:text-xl text-gray-400 max-w-2xl leading-relaxed">
          Craft professional, tailored resumes in minutes. Let our integrated AI write your summary and recommend target role skills, and download beautifully formatted PDFs instantly.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to={isAuthenticated ? '/dashboard' : '/register'}
            className="py-4 px-8 rounded-xl text-base font-bold bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white shadow-xl shadow-primary-950/30 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {isAuthenticated ? 'Go to Dashboard' : 'Get Started for Free'}
          </Link>
          <Link
            to={isAuthenticated ? '/dashboard' : '/login'}
            className="py-4 px-8 rounded-xl text-base font-bold glass-panel border border-white/10 hover:border-white/20 text-gray-200 hover:text-white transition-all duration-300"
          >
            {isAuthenticated ? 'Build a Resume' : 'Sign In'}
          </Link>
        </div>

        {/* Feature grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="p-6 rounded-2xl glass-panel text-left">
            <div className="w-10 h-10 rounded-lg bg-primary-600/20 text-primary-400 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">AI Summary & Skills</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Generate impactful professional summaries and relevant skills for any industry in one click using OpenAI.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel text-left">
            <div className="w-10 h-10 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Dynamic Templates</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Instantly toggle between Modern, Professional, and Creative layouts while keeping your information intact.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel text-left">
            <div className="w-10 h-10 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Premium PDF Export</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Export resumes into pixel-perfect PDF files locally in your browser using html2canvas and jsPDF libraries.
            </p>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-8 text-center text-xs text-gray-500 border-t border-white/5">
        &copy; {new Date().getFullYear()} CV.ai Resume Builder. Crafted with React, Node, and OpenAI.
      </footer>
    </div>
  );
};

export default Home;
