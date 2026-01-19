import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronRight, Check } from 'lucide-react';

export type DropdownTheme = 'teal' | 'amber' | 'emerald' | 'violet';

interface Item {
  label: string;
  value: string;
}

interface Group {
  label: string;
  items: Item[];
}

interface GroupedDropdownProps {
  label: string;
  icon: React.ReactNode;
  placeholder: string;
  groups: Group[];
  selectedValue: string | null;
  onSelect: (value: string) => void;
  theme: DropdownTheme;
}

const themeStyles = {
  teal: {
    activeBorder: 'border-teal-500',
    activeRing: 'focus:ring-teal-500',
    openRing: 'ring-teal-500/20',
    groupExpandedBg: 'bg-teal-50',
    groupExpandedText: 'text-teal-900',
    letterBg: 'bg-teal-200',
    letterText: 'text-teal-900',
    arrow: 'text-teal-600',
    itemSelected: 'text-teal-900 bg-teal-50/80',
    check: 'text-teal-600',
    hoverItem: 'hover:text-teal-900 hover:bg-teal-50/50'
  },
  amber: {
    activeBorder: 'border-amber-500',
    activeRing: 'focus:ring-amber-500',
    openRing: 'ring-amber-500/20',
    groupExpandedBg: 'bg-amber-50',
    groupExpandedText: 'text-amber-900',
    letterBg: 'bg-amber-200',
    letterText: 'text-amber-900',
    arrow: 'text-amber-600',
    itemSelected: 'text-amber-900 bg-amber-100',
    check: 'text-amber-700',
    hoverItem: 'hover:text-amber-900 hover:bg-amber-50'
  },
  emerald: {
    activeBorder: 'border-emerald-500',
    activeRing: 'focus:ring-emerald-500',
    openRing: 'ring-emerald-500/20',
    groupExpandedBg: 'bg-emerald-50',
    groupExpandedText: 'text-emerald-900',
    letterBg: 'bg-emerald-200',
    letterText: 'text-emerald-900',
    arrow: 'text-emerald-600',
    itemSelected: 'text-emerald-900 bg-emerald-50/80',
    check: 'text-emerald-600',
    hoverItem: 'hover:text-emerald-900 hover:bg-emerald-50/50'
  },
  violet: {
    activeBorder: 'border-violet-500',
    activeRing: 'focus:ring-violet-500',
    openRing: 'ring-violet-500/20',
    groupExpandedBg: 'bg-violet-50',
    groupExpandedText: 'text-violet-900',
    letterBg: 'bg-violet-200',
    letterText: 'text-violet-900',
    arrow: 'text-violet-600',
    itemSelected: 'text-violet-900 bg-violet-100',
    check: 'text-violet-700',
    hoverItem: 'hover:text-violet-900 hover:bg-violet-50'
  }
};

const GroupedDropdown: React.FC<GroupedDropdownProps> = ({
  label,
  icon,
  placeholder,
  groups,
  selectedValue,
  onSelect,
  theme = 'teal',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const styles = themeStyles[theme];

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Find label for selected value
  const getSelectedLabel = () => {
    if (!selectedValue) return null;
    for (const group of groups) {
      const item = group.items.find((i) => i.value === selectedValue);
      if (item) return item.label;
    }
    return selectedValue;
  };

  const handleSelect = (val: string) => {
    onSelect(val);
    setIsOpen(false);
  };

  const toggleGroup = (groupLabel: string) => {
    setExpandedGroup(expandedGroup === groupLabel ? null : groupLabel);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex items-center gap-2 ml-2 mb-3">
        {icon}
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
          {label}
        </label>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-white border text-left flex justify-between items-center rounded-[1.5rem] px-5 py-4 text-xs font-semibold transition-all shadow-sm outline-none focus:ring-2 ${styles.activeRing} ${
          isOpen ? `${styles.activeBorder} ring-2 ${styles.openRing}` : 'border-slate-200 hover:bg-slate-50 hover:border-slate-300'
        }`}
      >
        <span className={selectedValue ? 'text-slate-900' : 'text-slate-500'}>
          {getSelectedLabel() || placeholder}
        </span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-[1.5rem] shadow-2xl max-h-96 overflow-y-auto overflow-x-hidden animate-fade">
          <div className="p-2 space-y-1">
            {groups.map((group, groupIdx) => {
              const groupLetter = String.fromCharCode(65 + groupIdx); // A, B, C...
              const isExpanded = expandedGroup === group.label;
              const hasSelection = group.items.some(i => i.value === selectedValue);

              return (
                <div key={group.label} className="rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleGroup(group.label)}
                    className={`w-full flex items-center justify-between px-4 py-3 text-xs font-bold transition-colors ${
                      isExpanded 
                        ? `${styles.groupExpandedBg} ${styles.groupExpandedText}`
                        : hasSelection ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-5 h-5 flex items-center justify-center rounded-md text-[10px] ${isExpanded ? `${styles.letterBg} ${styles.letterText}` : 'bg-slate-200 text-slate-600'}`}>
                        {groupLetter}
                      </span>
                      <span>{group.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] text-slate-500 font-normal">({group.items.length})</span>
                        <ChevronRight className={`w-3 h-3 transition-transform ${isExpanded ? `rotate-900 ${styles.arrow}` : 'text-slate-400'}`} />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="bg-slate-50/50 border-t border-slate-100">
                      {group.items.map((item, itemIdx) => {
                        const isSelected = item.value === selectedValue;
                        return (
                          <button
                            key={item.value}
                            onClick={() => handleSelect(item.value)}
                            className={`w-full text-left px-4 py-2.5 pl-12 text-[11px] font-medium transition-all flex items-center justify-between group ${
                              isSelected ? styles.itemSelected : `text-slate-600 ${styles.hoverItem}`
                            }`}
                          >
                            <span className="flex gap-2">
                                <span className="text-slate-400 font-mono text-[9px]">{itemIdx + 1}.</span>
                                {item.label}
                            </span>
                            {isSelected && <Check className={`w-3 h-3 ${styles.check}`} />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            
            {groups.length === 0 && (
                <div className="p-4 text-center text-xs text-slate-500 italic">No hay datos disponibles</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupedDropdown;