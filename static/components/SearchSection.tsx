import React, { useMemo, useState, useRef, useEffect } from 'react';
import { Share2, Brain, Compass, Search, X, ChevronRight } from 'lucide-react';
import { PROCESSES, DISORDER_DESCRIPTIONS, TREATMENT_DESCRIPTIONS } from '../constants';
import { SelectionType } from '../types';
import GroupedDropdown from './GroupedDropdown';

interface SearchSectionProps {
  onSelect: (type: SelectionType, value: string) => void;
  selectedType: SelectionType;
  selectedValue: string | null;
}

interface SearchOption {
  type: SelectionType;
  label: string;
  value: string;
  category: string;
}

const SearchSection: React.FC<SearchSectionProps> = ({ onSelect, selectedType, selectedValue }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Prepare Dropdown Data (Existing logic)
  const processGroups = useMemo(() => {
    const grouped = PROCESSES.reduce((acc, process) => {
      if (!acc[process.categoria]) acc[process.categoria] = [];
      acc[process.categoria].push({ label: process.titulo, value: process.id });
      return acc;
    }, {} as Record<string, { label: string; value: string }[]>);

    return Object.keys(grouped).sort().map(cat => ({
      label: cat,
      items: grouped[cat].sort((a, b) => a.label.localeCompare(b.label))
    }));
  }, []);

  const disorderGroups = useMemo(() => {
    const grouped = Object.entries(DISORDER_DESCRIPTIONS).reduce((acc, [name, info]) => {
      const cat = info.category || 'Sin Categoría';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push({ label: name, value: name });
      return acc;
    }, {} as Record<string, { label: string; value: string }[]>);

    return Object.keys(grouped).sort().map(cat => ({
      label: cat,
      items: grouped[cat].sort((a, b) => a.label.localeCompare(b.label))
    }));
  }, []);

  const treatmentGroups = useMemo(() => {
    const grouped = Object.entries(TREATMENT_DESCRIPTIONS).reduce((acc, [name, info]) => {
      const cat = info.category || 'General';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push({ label: name, value: name });
      return acc;
    }, {} as Record<string, { label: string; value: string }[]>);

    return Object.keys(grouped).sort().map(cat => ({
      label: cat,
      items: grouped[cat].sort((a, b) => a.label.localeCompare(b.label))
    }));
  }, []);

  // New: Flatten all data for the global search
  const allOptions: SearchOption[] = useMemo(() => {
    const processes = PROCESSES.map(p => ({
      type: 'process' as SelectionType,
      label: p.titulo,
      value: p.id,
      category: 'Mantenimiento (Proceso)'
    }));

    const disorders = Object.keys(DISORDER_DESCRIPTIONS).map(d => ({
      type: 'disorder' as SelectionType,
      label: d,
      value: d,
      category: 'Trastorno Clínico'
    }));

    const treatments = Object.keys(TREATMENT_DESCRIPTIONS).map(t => ({
      type: 'treatment' as SelectionType,
      label: t,
      value: t,
      category: 'Intervención / Técnica'
    }));

    return [...processes, ...disorders, ...treatments];
  }, []);

  // Filter options based on search term
  const filteredOptions = useMemo(() => {
    if (!searchTerm) return [];
    const lowerTerm = searchTerm.toLowerCase();
    return allOptions.filter(opt => 
      opt.label.toLowerCase().includes(lowerTerm)
    ).slice(0, 10); // Limit to 10 results for performance
  }, [searchTerm, allOptions]);

  // Handle click outside to close search
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleGlobalSelect = (option: SearchOption) => {
    onSelect(option.type, option.value);
    setSearchTerm(''); // Optional: Clear search on select or keep it
    setIsSearchOpen(false);
  };

  const getTypeStyles = (type: SelectionType) => {
    switch (type) {
      case 'process': return { color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-200', icon: Share2 };
      case 'disorder': return { color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-200', icon: Brain };
      case 'treatment': return { color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: Compass };
      default: return { color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200', icon: Search };
    }
  };

  return (
    <div className="space-y-8 animate-fade relative z-50">
      
      {/* 1. Categorical Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GroupedDropdown
          label="Por Proceso"
          icon={<Share2 className="w-3 h-3 text-teal-500" />}
          placeholder="Seleccione motor funcional..."
          groups={processGroups}
          selectedValue={selectedType === 'process' ? selectedValue : null}
          onSelect={(val) => onSelect('process', val)}
          theme="teal"
        />

        <GroupedDropdown
          label="Por Trastorno"
          icon={<Brain className="w-3 h-3 text-violet-500" />}
          placeholder="Seleccione diagnóstico..."
          groups={disorderGroups}
          selectedValue={selectedType === 'disorder' ? selectedValue : null}
          onSelect={(val) => onSelect('disorder', val)}
          theme="violet"
        />

        <GroupedDropdown
          label="Por Tratamiento"
          icon={<Compass className="w-3 h-3 text-emerald-500" />}
          placeholder="Seleccione técnica PBE..."
          groups={treatmentGroups}
          selectedValue={selectedType === 'treatment' ? selectedValue : null}
          onSelect={(val) => onSelect('treatment', val)}
          theme="emerald"
        />
      </div>

      {/* 2. Global Smart Search */}
      <div ref={searchRef} className="relative max-w-2xl mx-auto w-full px-2 md:px-0">
        <div className="relative group">
           <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400 group-focus-within:text-teal-600 transition-colors" />
           </div>
           <input
              type="text"
              className="block w-full pl-11 pr-10 py-4 border border-slate-200 rounded-full leading-5 bg-white placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 sm:text-sm shadow-sm transition-all"
              placeholder="Buscador inteligente (ej. 'Ansiedad', 'Rumiación', 'TCC')..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
           />
           {searchTerm && (
             <button 
                onClick={() => { setSearchTerm(''); setIsSearchOpen(false); }}
                className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer text-slate-400 hover:text-slate-600"
             >
               <X className="h-4 w-4" />
             </button>
           )}
        </div>

        {/* Search Results Dropdown */}
        {isSearchOpen && searchTerm && (
          <div className="absolute mt-2 w-full bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-[100] animate-fade">
             {filteredOptions.length > 0 ? (
               <ul className="max-h-80 overflow-y-auto py-2">
                 {filteredOptions.map((option, idx) => {
                   const style = getTypeStyles(option.type);
                   const Icon = style.icon;
                   
                   return (
                     <li key={`${option.type}-${option.value}-${idx}`}>
                       <button
                         onClick={() => handleGlobalSelect(option)}
                         className="w-full text-left px-5 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between group border-b border-slate-50 last:border-0"
                       >
                         <div className="flex items-center gap-4">
                           <div className={`p-2 rounded-xl ${style.bg} ${style.color} shrink-0`}>
                              <Icon className="w-5 h-5" />
                           </div>
                           <div>
                             <p className="text-sm font-bold text-slate-800 group-hover:text-teal-700 transition-colors">
                               {option.label}
                             </p>
                             <p className={`text-[10px] font-bold uppercase tracking-wider ${style.color}`}>
                               {option.category}
                             </p>
                           </div>
                         </div>
                         <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
                       </button>
                     </li>
                   );
                 })}
               </ul>
             ) : (
               <div className="px-6 py-8 text-center text-slate-500">
                 <p className="text-sm">No se encontraron resultados para "{searchTerm}"</p>
               </div>
             )}
             
             {/* Legend Footer */}
             {filteredOptions.length > 0 && (
                <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex gap-4 text-[9px] uppercase font-black tracking-widest text-slate-400 justify-center">
                   <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-500"></span> Proceso</span>
                   <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-violet-500"></span> Trastorno</span>
                   <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Tratamiento</span>
                </div>
             )}
          </div>
        )}
      </div>
      
    </div>
  );
};

export default SearchSection;