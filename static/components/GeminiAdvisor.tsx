import React, { useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { getClinicalInsight } from '../services/geminiService';

interface GeminiAdvisorProps {
  type: 'process' | 'disorder' | 'treatment';
  name: string;
}

const GeminiAdvisor: React.FC<GeminiAdvisorProps> = ({ type, name }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setResponse(null);
    
    try {
      const result = await getClinicalInsight(type, name, query);
      setResponse(result);
    } catch (e) {
      setResponse("Error connecting to clinical supervisor.");
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "Give me a clinical vignette example",
    "How do I explain this to a patient?",
    "What is a common obstacle in therapy?"
  ];

  return (
    <div className="mt-8 bg-gradient-to-r from-teal-50 to-indigo-50 border border-teal-100 rounded-3xl p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-30">
        <Sparkles size={80} className="text-teal-200" />
      </div>

      <div className="relative z-10">
        <h3 className="text-teal-700 font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          AI Clinical Assistant
        </h3>
        
        {!response ? (
          <div className="space-y-4">
             <div className="flex flex-wrap gap-2 mb-4">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setQuery(s)}
                  className="text-[10px] bg-white hover:bg-teal-50 text-slate-500 hover:text-teal-700 px-3 py-1.5 rounded-full transition-colors border border-slate-200 hover:border-teal-200 shadow-sm"
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                placeholder={`Ask about ${name}...`}
                className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all placeholder:text-slate-400 shadow-sm"
              />
              <button 
                onClick={handleAsk}
                disabled={loading}
                className="bg-teal-600 hover:bg-teal-500 text-white rounded-xl px-4 flex items-center justify-center transition-colors disabled:opacity-50 shadow-md shadow-teal-500/20"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
             <div className="bg-white border border-slate-100 rounded-xl p-6 text-slate-600 text-sm leading-relaxed mb-4 shadow-sm">
                {response}
             </div>
             <button 
              onClick={() => { setResponse(null); setQuery(''); }}
              className="text-xs text-teal-600 font-semibold hover:text-teal-800 transition-colors"
             >
               Ask another question
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeminiAdvisor;