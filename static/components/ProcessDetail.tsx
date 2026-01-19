import React from 'react';
import { Share2, Target, ArrowRight, Layers } from 'lucide-react';
import { Process, SelectionType } from '../types';

interface ProcessDetailProps {
  process: Process;
  onNavigate: (type: SelectionType, value: string) => void;
}

const ProcessDetail: React.FC<ProcessDetailProps> = ({ process, onNavigate }) => {
  return (
    <div className="w-full bg-gradient-to-br from-white to-teal-50/50 border border-teal-100 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-16 shadow-xl shadow-teal-500/5 animate-fade relative overflow-hidden transition-all duration-500">
      {/* Abstract Background Shape - Adjusted size for mobile */}
      <div className="absolute top-0 right-0 w-48 h-48 md:w-96 md:h-96 bg-teal-100/40 blur-[60px] md:blur-[100px] rounded-full -mr-20 -mt-20 md:-mr-40 md:-mt-40 pointer-events-none"></div>
      
      <div className="relative z-10 space-y-8 md:space-y-12">
        {/* Header - Teal Theme (Processes) */}
        <section className="space-y-4 md:space-y-6">
          <div className="flex flex-wrap gap-2">
            <span className="bg-teal-100 text-teal-800 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest shadow-sm border border-teal-200">
                Mantenimiento
            </span>
            <span className="bg-white/80 text-slate-600 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest shadow-sm flex items-center gap-2 border border-slate-200">
                <Layers className="w-3 h-3" /> {process.categoria}
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8">
            <div className="bg-teal-50 p-4 md:p-6 rounded-2xl md:rounded-3xl text-teal-600 shrink-0 border border-teal-100 shadow-sm">
              <Share2 className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <div className="flex-1 space-y-2 md:space-y-3 w-full">
              <h2 className="text-slate-900 text-3xl md:text-5xl font-extrabold tracking-tight break-words">
                {process.titulo}
              </h2>
              <p className="text-slate-700 text-base md:text-lg leading-relaxed italic border-l-4 border-teal-300 pl-4 md:pl-6 font-medium">
                "{process.motor}"
              </p>
            </div>
          </div>
        </section>

        {/* Associated Disorders - Violet Theme Links (formerly Amber) */}
        <section className="space-y-4 md:space-y-6">
          <span className="text-violet-600 text-[9px] md:text-[10px] font-black uppercase tracking-widest pl-1 md:pl-2 block">
            Trastornos asociados (Eje Diagnóstico)
          </span>
          <div className="flex flex-wrap gap-2 md:gap-3 pl-1 md:pl-20">
            {process.superficie.map((s) => (
              <button
                key={s}
                onClick={() => onNavigate('disorder', s)}
                className="px-4 py-2 md:px-5 md:py-2.5 bg-white border border-violet-200 text-violet-700 rounded-xl md:rounded-2xl text-[10px] md:text-[11px] font-bold hover:bg-violet-50 hover:border-violet-300 hover:text-violet-900 transition-all uppercase flex items-center gap-2 shadow-sm hover:shadow-violet-500/10 active:scale-95"
              >
                {s} <ArrowRight className="w-3 h-3 opacity-50" />
              </button>
            ))}
          </div>
        </section>

        {/* Treatment Tools - Emerald Theme Links (Esmeralda) */}
        <section className="space-y-6 md:space-y-8">
          <span className="bg-emerald-100 text-emerald-800 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest shadow-sm inline-block border border-emerald-200">
            Tratamiento sugerido
          </span>
          <div className="space-y-6 md:space-y-8 md:pl-20">
            {/* Target Variable - Teal (since it belongs to process) */}
            <div className="inline-flex items-center gap-3 bg-teal-50 px-4 py-2 md:px-6 md:py-3 rounded-2xl text-xs font-bold text-teal-800 border border-teal-200 shadow-sm w-full md:w-auto">
              <Target className="w-4 h-4 shrink-0" /> 
              <span className="truncate">Diana Terapéutica: {process.variable}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {process.herramientas.map((h, idx) => (
                <div
                  key={idx}
                  onClick={() => onNavigate('treatment', h.t)}
                  className="bg-white border border-emerald-100 p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] group cursor-pointer hover:border-emerald-300 hover:bg-emerald-50/30 hover:shadow-lg hover:shadow-emerald-500/5 transition-all relative overflow-hidden active:scale-[0.99]"
                >
                  <div className="absolute top-0 right-0 w-12 h-12 md:w-16 md:h-16 bg-emerald-50 rounded-bl-[1.5rem] md:rounded-bl-[2rem] -mr-3 -mt-3 md:-mr-4 md:-mt-4 transition-transform group-hover:scale-110"></div>
                  
                  <div className="flex justify-between items-start md:items-center mb-3 md:mb-4 relative z-10 gap-2">
                    <span className="text-slate-800 font-bold text-base md:text-lg group-hover:text-emerald-700 transition-colors leading-tight">
                      {h.t}
                    </span>
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-1 md:px-3 md:py-1 rounded-lg text-[8px] md:text-[9px] font-black uppercase border border-emerald-200 shrink-0 whitespace-nowrap">
                      Grado {h.g}
                    </span>
                  </div>
                  <p className="text-[11px] md:text-xs text-slate-600 relative z-10">
                    <b className="text-emerald-700 uppercase text-[9px] block mb-0.5 md:mb-1">Mecanismo:</b> 
                    {h.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProcessDetail;