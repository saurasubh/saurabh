
import React, { useState, useRef } from 'react';
import { seekWisdom } from './services/geminiService';
import { SynthesisResult, LoadingState } from './types';
import WisdomCard from './components/WisdomCard';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SynthesisResult | null>(null);
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(LoadingState.SEEKING);
    setError(null);
    try {
      const data = await seekWisdom(query);
      setResult(data);
      setLoading(LoadingState.IDLE);
      
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError('The wisdom is currently obscured. Please try seeking again shortly.');
      setLoading(LoadingState.ERROR);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
      {/* Header */}
      <header className="text-center mb-16 space-y-4">
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight">
          The Sphere <span className="text-indigo-600">of Insight</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto italic font-medium">
          "Observation, Celebration, Duty, Philosophy, and Science—interwoven to resolve your heart's unrest."
        </p>
      </header>

      {/* Input Section */}
      <section className="max-w-3xl mx-auto mb-20">
        <form onSubmit={handleSubmit} className="relative group">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe the worry, doubt, or question that is troubling your mind..."
            className="w-full h-44 p-8 rounded-[2rem] border-2 border-slate-200 focus:border-indigo-500 focus:ring-8 focus:ring-indigo-500/5 outline-none transition-all text-xl text-slate-800 bg-white shadow-2xl resize-none placeholder:text-slate-300"
          />
          <button
            type="submit"
            disabled={loading === LoadingState.SEEKING || !query.trim()}
            className="absolute bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white px-10 py-4 rounded-2xl font-bold shadow-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-3"
          >
            {loading === LoadingState.SEEKING ? (
              <>
                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                Synthesizing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.047a1 1 0 01.897.95V4.69l3.58 3.581a1 1 0 010 1.414l-3.58 3.58v2.693a1 1 0 01-.897.95 8.001 8.001 0 01-14.903-4.5 8.001 8.001 0 0114.903-4.5z" clipRule="evenodd" /></svg>
                Ask the Sages
              </>
            )}
          </button>
        </form>
        {error && (
          <p className="mt-6 text-center text-red-500 font-semibold bg-red-50 p-3 rounded-xl border border-red-100">{error}</p>
        )}
      </section>

      {/* Results Section */}
      {result && (
        <main ref={resultsRef} className="space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
          
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">The Five Pillars</h2>
            <div className="w-20 h-1 bg-indigo-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <WisdomCard 
              data={result.krishnamurti}
              colorClass="hover:border-slate-400 border-l-4 border-l-slate-400"
              icon={
                <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              }
            />
            <WisdomCard 
              data={result.osho}
              colorClass="hover:border-orange-400 border-l-4 border-l-orange-400"
              icon={
                <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
              }
            />
            <WisdomCard 
              data={result.bhagavadGita}
              colorClass="hover:border-amber-400 border-l-4 border-l-amber-400"
              icon={
                <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              }
            />
            {/* New Dynamic Philosopher Card */}
            <WisdomCard 
              data={result.dynamicPhilosopher}
              colorClass="hover:border-emerald-400 border-l-4 border-l-emerald-400"
              icon={
                <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              }
            />
            {/* Scientific Perspective Card */}
            <WisdomCard 
              data={result.scientific}
              colorClass="hover:border-cyan-400 border-l-4 border-l-cyan-400"
              icon={
                <svg className="w-6 h-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-2.58.345l-2.333-.467a2 2 0 00-1.022.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-2.58.345l-2.333-.467" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2" />
                </svg>
              }
            />
          </div>

          <div className="bg-indigo-900 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden text-white">
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
              </svg>
            </div>
            <div className="relative z-10 max-w-4xl">
              <span className="inline-block px-4 py-1 bg-indigo-500/30 rounded-full text-sm font-bold uppercase tracking-widest mb-4">Integrated Best Option</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 serif italic">The Unified Synthesis</h2>
              <div className="prose prose-invert prose-xl max-w-none whitespace-pre-wrap leading-relaxed serif font-light text-indigo-50">
                {result.unifiedSynthesis}
              </div>
              <div className="mt-12 flex gap-4">
                <button 
                   onClick={() => window.print()}
                   className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-semibold transition-colors border border-white/20"
                >
                  Save Reflection
                </button>
              </div>
            </div>
          </div>
          
          <div className="text-center pt-8">
            <button 
              onClick={() => {
                setQuery('');
                setResult(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-all flex items-center gap-3 mx-auto font-bold"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Pose another question
            </button>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="mt-32 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} The Sphere of Insight. A synthesis of ancient and modern understanding.</p>
        <p className="mt-3 font-medium text-slate-300">"Truth is a pathless land." — J. Krishnamurti</p>
      </footer>
    </div>
  );
};

export default App;
