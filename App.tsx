import React, { useState, useRef, useEffect } from "react";
import { generateBrandProfile } from "./services/gemini";
import { BrandProfile } from "./types";
import { BrandDisplay } from "./components/BrandDisplay";
import { Sparkles, ArrowRight, Loader2, Command, CheckCircle2 } from "lucide-react";

const PRESETS = [
  "Fintech Startup",
  "Organic Bakery",
  "SaaS Platform",
  "Digital Agency",
  "Coffee Shop"
];

// Simple Toast Component
const Toast: React.FC<{ message: string; visible: boolean }> = ({ message, visible }) => (
  <div
    className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 transform ${
      visible ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"
    }`}
  >
    <div className="bg-indigo-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 border border-indigo-700/50 backdrop-blur-sm">
      <CheckCircle2 size={18} className="text-green-400" />
      <span className="font-medium text-sm">{message}</span>
    </div>
  </div>
);

const App: React.FC = () => {
  const [businessType, setBusinessType] = useState("");
  const [data, setData] = useState<BrandProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async (e?: React.FormEvent, overrideInput?: string) => {
    if (e) e.preventDefault();
    const query = overrideInput || businessType;
    if (!query.trim()) return;

    if (overrideInput) setBusinessType(overrideInput);

    setLoading(true);
    setError(null);
    setData(null); // Clear previous results to trigger re-animation
    setShowToast(false);

    try {
      const result = await generateBrandProfile(query);
      setData(result);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      setError("Failed to generate brand profile. Please try again or check your API limit.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      inputRef.current?.focus();
    }, 500);
  };

  // Auto-scroll to results when data loads
  useEffect(() => {
    if (data && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [data]);

  return (
    <div className="min-h-screen pb-20 relative">
      <Toast message="Brand Identity Generated!" visible={showToast} />

      {/* Navigation / Header */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600 cursor-pointer" onClick={() => { setData(null); setBusinessType(""); }}>
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                <Command size={20} />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">BrandGen<span className="text-indigo-600">.ai</span></span>
          </div>
          <a href="https://ai.google.dev" target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
            Powered by Gemini
          </a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-12 md:pt-20">
        
        {/* Intro Section - only show when no data is present to keep top clean */}
        {!data && !loading && (
            <div className="text-center space-y-6 mb-12 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-medium mb-4">
                    <Sparkles size={14} />
                    <span>MVP Brand Generator</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                    Create a brand identity in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">seconds.</span>
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed">
                    Enter a business type, and our AI will generate a complete brand profile including name, colors, copy, and logo concepts.
                </p>
            </div>
        )}

        {/* Input Section */}
        <div className={`transition-all duration-500 ${data ? 'mb-12' : 'mb-20 max-w-xl mx-auto'}`}>
            <form onSubmit={(e) => handleGenerate(e)} className="relative group z-10">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                <div className="relative flex items-center bg-white rounded-xl shadow-xl p-2 border border-slate-100">
                    <input
                        ref={inputRef}
                        type="text"
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        placeholder="e.g. Vegan Bakery, Fintech App, Dog Walking Service..."
                        className="flex-1 bg-transparent px-4 py-3 text-lg outline-none placeholder:text-slate-400 text-slate-900"
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={loading || !businessType.trim()}
                        className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={20} className="animate-spin" />
                                <span className="hidden sm:inline">Generating...</span>
                            </>
                        ) : (
                            <>
                                <span>Generate</span>
                                <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </div>
            </form>
            
            {/* Presets - Only show if not loading and no data yet, to keep interface clean */}
            {!data && !loading && (
              <div className="mt-6 flex flex-wrap justify-center gap-2 animate-in fade-in delay-200">
                <span className="text-sm text-slate-400 font-medium mr-2 py-1.5">Try examples:</span>
                {PRESETS.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => handleGenerate(undefined, preset)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 text-sm font-medium rounded-full transition-colors border border-transparent hover:border-indigo-100"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            )}

            {error && (
                <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg text-sm text-center border border-red-100 animate-in fade-in">
                    {error}
                </div>
            )}
        </div>

        {/* Loading State Placeholder */}
        {loading && !data && (
            <div className="max-w-4xl mx-auto space-y-8 animate-pulse">
                <div className="h-12 bg-slate-200 rounded-lg w-1/3 mx-auto"></div>
                <div className="h-6 bg-slate-200 rounded w-1/2 mx-auto"></div>
                <div className="h-64 bg-slate-200 rounded-3xl w-full"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="h-40 bg-slate-200 rounded-2xl"></div>
                     <div className="h-40 bg-slate-200 rounded-2xl"></div>
                     <div className="h-40 bg-slate-200 rounded-2xl"></div>
                </div>
            </div>
        )}

        {/* Result Display */}
        {data && (
          <div ref={resultsRef}>
            <BrandDisplay data={data} onRegenerate={handleRegenerate} />
          </div>
        )}

      </main>
    </div>
  );
};

export default App;