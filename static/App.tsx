import React, { useState, useCallback, useEffect } from 'react';
import { Dna, GitBranch, BookOpen, Search, ChevronDown, ChevronUp, Book, UserCheck, ArrowRight } from 'lucide-react';
import SearchSection from './components/SearchSection';
import ProcessDetail from './components/ProcessDetail';
import DisorderDetail from './components/DisorderDetail';
import TreatmentDetail from './components/TreatmentDetail';
import ProtocolGuide from './components/ProtocolGuide';
import LegalModal from './components/LegalModal';
import { PROCESSES, DISORDER_DESCRIPTIONS, TREATMENT_DESCRIPTIONS } from './constants';
import { SelectionType, AppSelection } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<'mapeo' | 'protocolos'>('mapeo');
  const [selection, setSelection] = useState<AppSelection>({ type: null, value: null });
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [showSources, setShowSources] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('psicothera_legal_accepted');
    if (!hasAccepted) {
      setShowLegalModal(true);
    }
  }, []);

  const handleLegalAccept = () => {
    localStorage.setItem('psicothera_legal_accepted', 'true');
    setShowLegalModal(false);
  };

  const handleSelect = useCallback((type: SelectionType, value: string) => {
    setActiveTab('mapeo'); // Force switch to map view on selection
    setSelection({ type, value });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderDetailView = () => {
    if (!selection.value || !selection.type) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[40vh] md:min-h-[50vh] animate-fade-in px-4">
          <div className="bg-white border border-dashed border-slate-300 rounded-[2rem] md:rounded-[4rem] p-8 md:p-20 text-center space-y-6 max-w-2xl opacity-80 shadow-sm md:shadow-none w-full">
            <div className="bg-slate-50 w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100">
              <Search className="w-8 h-8 md:w-10 md:h-10 text-slate-400" />
            </div>
            <div>
              <h2 className="text-slate-900 text-xl md:text-2xl font-black mb-2 uppercase tracking-tighter">Analizador Funcional</h2>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                Seleccione un elemento en el buscador superior para desglosar la evidencia clínica de <strong>Fonseca-Pedrero (2021)</strong>.
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (selection.type === 'process') {
      const process = PROCESSES.find(p => p.id === selection.value);
      if (!process) return null;
      return <ProcessDetail process={process} onNavigate={handleSelect} />;
    }

    if (selection.type === 'disorder') {
      const info = DISORDER_DESCRIPTIONS[selection.value] || { desc: "Descripción en revisión.", pbe: "N/A", category: "Sin categoría" };
      const relatedProcesses = PROCESSES.filter(p => p.superficie.includes(selection.value!)).slice(0, 8);
      return <DisorderDetail name={selection.value} info={info} processes={relatedProcesses} onNavigate={handleSelect} />;
    }

    if (selection.type === 'treatment') {
      const treatmentInfo = TREATMENT_DESCRIPTIONS[selection.value] || { desc: "Intervención basada en protocolos empíricamente apoyados.", category: "General" };
      const relatedProcesses = PROCESSES.filter(p => p.herramientas.some(h => h.t === selection.value));
      return (
        <TreatmentDetail 
            name={selection.value} 
            description={treatmentInfo.desc} 
            category={treatmentInfo.category}
            processes={relatedProcesses} 
            onNavigate={handleSelect} 
        />
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] font-sans">
      <LegalModal isOpen={showLegalModal} onAccept={handleLegalAccept} />

      {/* Header */}
      <header className="sticky top-0 z-[60] glass border-b border-slate-200 px-4 md:px-6 py-3 md:py-4 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="flex items-center gap-3 cursor-pointer self-start md:self-auto" onClick={() => setSelection({ type: null, value: null })}>
            <div className="bg-teal-600 p-2 rounded-xl shadow-lg shadow-teal-500/20 shrink-0">
              <Dna className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="text-slate-800 font-bold text-base md:text-lg tracking-tight uppercase flex items-center gap-2">
                psicoTHERA <span className="text-teal-600 font-black">Analysis</span>
              </h1>
              <p className="text-[9px] md:text-[10px] text-slate-500 uppercase tracking-widest font-black hidden sm:block">Motor de Mapeo Avanzado v4.3</p>
            </div>
          </div>

          <nav className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 w-full md:w-auto overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setActiveTab('mapeo')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-6 py-2 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeTab === 'mapeo' 
                ? 'bg-white shadow-sm text-teal-700' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" /> Mapeo
            </button>
            <button
              onClick={() => setActiveTab('protocolos')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-6 py-2 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeTab === 'protocolos' 
                ? 'bg-white shadow-sm text-teal-700' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Guía de uso
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 flex-grow w-full space-y-6 md:space-y-10">
        
        {/* Search Section (Always visible in Map view) */}
        {activeTab === 'mapeo' && (
          <>
            <SearchSection 
              onSelect={handleSelect} 
              selectedType={selection.type} 
              selectedValue={selection.value} 
            />
            <div className="w-full min-h-[50vh] transition-all duration-300">
               {renderDetailView()}
            </div>
          </>
        )}

        {/* Protocol Guide View */}
        {activeTab === 'protocolos' && (
          <ProtocolGuide />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-5xl mx-auto px-6 py-12 md:py-16 space-y-10">
          
          {/* Professional Contact Banner */}
          <a 
            href="https://joaquinpavonperez.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block relative overflow-hidden bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-2xl shadow-slate-200 border border-slate-700 group hover:-translate-y-1 transition-transform duration-300"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/20 blur-[80px] rounded-full -mr-20 -mt-20 pointer-events-none"></div>
             
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                <div className="space-y-3">
                   <div className="inline-flex items-center gap-2 bg-teal-900/50 border border-teal-700/50 rounded-full px-3 py-1 text-teal-300 text-[10px] font-bold uppercase tracking-widest">
                      <UserCheck className="w-3 h-3" />
                      Consulta Clínica
                   </div>
                   <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                      ¿Necesitas ayuda profesional?
                   </h3>
                   <p className="text-slate-400 text-sm md:text-base font-medium max-w-lg">
                      La información de esta app es educativa. Para un diagnóstico y tratamiento adaptado a tu caso, contacta con un especialista.
                   </p>
                </div>
                
                <div className="shrink-0">
                   <div className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold text-sm md:text-base flex items-center gap-3 shadow-lg group-hover:bg-teal-50 group-hover:text-teal-900 transition-all">
                      Joaquín Pavón Pérez
                      <ArrowRight className="w-5 h-5 text-teal-600" />
                   </div>
                </div>
             </div>
          </a>

          {/* Logo & Version */}
          <div className="text-center space-y-2">
            <p className="text-[10px] font-black text-teal-600 uppercase tracking-[0.3em] md:tracking-[0.4em]">psicoTHERA Engine v4.3</p>
            <p className="text-[9px] text-slate-500 uppercase tracking-[0.15em]">Formulación Transdiagnóstica • Basado en Evidencia</p>
          </div>

          {/* Legal Disclaimer */}
          <div className="bg-slate-50 rounded-2xl p-6 md:p-8 text-center md:text-justify border border-slate-100">
            <h4 className="text-slate-700 font-bold text-xs uppercase tracking-wider mb-3 text-center">Información importante y ética de uso</h4>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
              Esta aplicación es una herramienta de consulta fundamentada en bibliografía científica y técnica. Su propósito es estrictamente informativo y de apoyo documental, por lo que no sustituye la evaluación, el diagnóstico ni el criterio clínico de un profesional de la salud.
              El uso de este recurso no establece una relación profesional psicólogo-consultante. Le recomendamos no tomar decisiones sobre su salud mental basadas exclusivamente en esta información y buscar siempre la valoración personalizada de un profesional colegiado. Si se encuentra en una situación de crisis, por favor acuda a los servicios de emergencia de su localidad.
            </p>
          </div>

          {/* References Toggle */}
          <div className="flex flex-col items-center">
            <button 
              onClick={() => setShowSources(!showSources)}
              className="group flex items-center gap-2 text-slate-600 hover:text-teal-700 transition-colors text-xs font-semibold uppercase tracking-widest"
            >
              <Book className="w-4 h-4" />
              Ver fuentes bibliográficas
              {showSources ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            {showSources && (
              <div className="mt-6 w-full max-w-2xl bg-white border border-slate-200 rounded-xl p-6 animate-fade shadow-sm">
                <ul className="space-y-3 text-xs text-slate-700 font-medium">
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>American Psychiatric Association. (2014).</strong> Manual diagnóstico y estadístico de los trastornos mentales (DSM-5) (5.ª ed.). <em>Madrid: Editorial Médica Panamericana.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>APA (American Psychological Association).</strong> Clinical Practice Guideline for the Treatment of Posttraumatic Stress Disorder (PTSD) & Depression.
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Bados, A. (2015).</strong> Trastorno de ansiedad generalizada: Guía para el terapeuta. <em>Madrid: Editorial Síntesis.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Baile Ayensa, J. I. (2014).</strong> Psicología clínica y de la salud en adultos: manual de casos. <em>Madrid: Ediciones CEF.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Barlow, D. H., et al. (2017).</strong> Unified Protocol for Transdiagnostic Treatment of Emotional Disorders. <em>Oxford University Press</em>.
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Caballo, V. E. (Dir.). (2011).</strong> Manual para la evaluación clínica de los trastornos psicológicos: Trastornos de la edad adulta e informes psicológicos. <em>Madrid: Ediciones Pirámide.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Comunidad de Madrid. (2019).</strong> Protocolo de atención al duelo en la Comunidad de Madrid: Documento de apoyo a los profesionales de la salud. <em>Madrid: Consejería de Sanidad.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Fairburn, C. G. (2008).</strong> Cognitive Behavior Therapy and Eating Disorders. <em>New York: The Guilford Press.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Fonseca-Pedrero, E., et al. (2021).</strong> Tratamientos psicológicos empíricamente apoyados para adultos: Una revisión selectiva. <em>Psicothema, 33</em>(2), 188-197.
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012).</strong> Acceptance and commitment therapy: The process and practice of mindful change. <em>Guilford Press</em>.
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Leeds, A. M. (2011).</strong> Guía de protocolos estándar de EMDR para terapeutas, supervisores y consultores. <em>Bilbao: Desclée De Brouwer.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Meichenbaum, D. (1987).</strong> Manual de inoculación de estrés. <em>Barcelona: Martínez Roca.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Ruiz Fernández, M. Á., Díaz García, M. I. y Villalobos Crespo, A. (2012).</strong> Manual de Técnicas de Intervención Cognitivo Conductuales. <em>Bilbao: Desclée De Brouwer.</em>
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>SIGN (Scottish Intercollegiate Guidelines Network).</strong> (2019). Sign 50: a guideline developer's handbook.
                  </li>
                  <li className="pl-2 border-l-2 border-teal-200">
                    <strong>Young, J. E., Klosko, J. S. y Weishaar, M. E. (2015).</strong> Terapia de Esquemas: Guía práctica. <em>Bilbao: Desclée De Brouwer.</em>
                  </li>
                </ul>
              </div>
            )}
          </div>

        </div>
      </footer>
    </div>
  );
}

export default App;