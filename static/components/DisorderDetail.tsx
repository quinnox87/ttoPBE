import React from 'react';
import { GitBranch, Layers, Brain } from 'lucide-react';
import { DisorderInfo, Process, SelectionType } from '../types';

interface DisorderDetailProps {
  name: string;
  info: DisorderInfo;
  processes: Process[];
  onNavigate: (type: SelectionType, value: string) => void;
}

const DisorderDetail: React.FC<DisorderDetailProps> = ({ name, info, processes, onNavigate }) => {
  return (
    <div className="w-full bg-gradient-to-br from-white to-violet-50/50 border border-violet-100 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-16 shadow-xl shadow-violet-500/5 relative overflow-hidden transition-all duration-500 animate-fade">
      {/* Abstract Background Shape */}
      <div className="absolute top-0 right-0 w-48 h-48 md:w-80 md:h-80 bg-violet-100/40 blur-[60px] md:blur-[100px] rounded-full -mr-20 -mt-20 md:-mr-32 md:-mt-32 pointer-events-none"></div>
      
      <div className="relative z-10 space-y-8 md:space-y-12">
        {/* Header - Violet Theme (Trastornos) */}
        <section className="space-y-4 md:space-y-6">
          <div className="flex flex-wrap gap-2">
            <span className="bg-violet-100 text-violet-900 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest shadow-sm border border-violet-200">
              Ficha de Trastorno
            </span>
            {info.category && (
              <span className="bg-white/80 text-slate-600 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest shadow-sm flex items-center gap-2 border border-slate-200">
                <Layers className="w-3 h-3" /> {info.category}
              </span>
            )}
          </div>
          <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8">
            <div className="bg-violet-50 p-4 md:p-6 rounded-2xl md:rounded-3xl text-violet-600 shrink-0 border border-violet-100 shadow-sm">
                <Brain className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <div className="flex-1 space-y-3 md:space-y-4 w-full">
                <h2 className="text-slate-900 text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-tight break-words">
                    {name}
                </h2>
                <p className="text-slate-700 text-base md:text-xl lg:text-2xl leading-relaxed italic border-l-4 border-violet-300 pl-4 md:pl-8 max-w-4xl font-medium">
                    {info.desc}
                </p>
            </div>
          </div>
        </section>

        {/* Associated Processes - Teal Theme Links */}
        <section className="space-y-4 md:space-y-6">
          <h4 className="text-teal-600 text-[9px] md:text-[10px] font-black uppercase tracking-widest pl-1 md:pl-2">
            Mantenimientos Implicados (Procesos)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {processes.length > 0 ? processes.map((p) => (
              <button
                key={p.id}
                onClick={() => onNavigate('process', p.id)}
                className="p-5 md:p-6 bg-white border border-teal-100 rounded-[1.5rem] md:rounded-[2rem] text-left hover:border-teal-300 hover:bg-teal-50/30 hover:shadow-lg hover:shadow-teal-500/5 transition-all group relative overflow-hidden active:scale-[0.98]"
              >
                 <div className="absolute top-0 right-0 w-12 h-12 md:w-16 md:h-16 bg-teal-50 rounded-bl-[1.5rem] md:rounded-bl-[2rem] -mr-4 -mt-4 md:-mr-6 md:-mt-6 transition-transform group-hover:scale-125"></div>
                <div className="flex justify-between items-start mb-2 md:mb-3 relative z-10">
                  <GitBranch className="w-4 h-4 text-teal-600 group-hover:text-teal-700" />
                </div>
                <h4 className="text-slate-800 font-bold text-xs md:text-sm uppercase mb-1 group-hover:text-teal-800 relative z-10 pr-4">
                  {p.titulo}
                </h4>
                <p className="text-[9px] text-slate-500 uppercase font-black relative z-10">
                  Diana: {p.variable}
                </p>
              </button>
            )) : (
              <div className="col-span-full text-slate-500 italic text-sm pl-4">
                No hay procesos específicos mapeados directamente aún.
              </div>
            )}
          </div>
        </section>

        {/* Suggested PBE - Emerald Theme Section (Esmeralda) */}
        <section className="bg-emerald-50/50 border border-emerald-100 p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] relative overflow-hidden">
           <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-emerald-100/50 rounded-full -mr-10 -mt-10 md:-mr-16 md:-mt-16 pointer-events-none"></div>
          <h4 className="text-emerald-800 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] mb-3 md:mb-4">
            Tratamiento sugerido (Fonseca 2021)
          </h4>
          <p className="text-slate-900 text-base md:text-xl font-bold leading-relaxed">
            {info.pbe}
          </p>
        </section>
      </div>
    </div>
  );
};

export default DisorderDetail;