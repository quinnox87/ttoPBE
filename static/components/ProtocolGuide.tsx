import React from 'react';
import { ShieldCheck, Share2, Target, Brain, Compass, BookOpen, BarChart3, Microscope, FileText, CheckCircle2 } from 'lucide-react';

const ProtocolGuide: React.FC = () => {
  return (
    <div className="space-y-10 md:space-y-16 animate-fade-in pb-10">
      
      {/* Intro Section */}
      <div className="text-center space-y-3 md:space-y-4 max-w-3xl mx-auto px-2">
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
          Guía de Mapeo Transdiagnóstico
        </h2>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed font-medium">
          Este motor utiliza la lógica de la <strong className="text-teal-700">Psicología Basada en la Evidencia (PBE)</strong> para deconstruir etiquetas diagnósticas en procesos funcionales. A continuación se explica cómo interpretar las relaciones y la calidad de la evidencia.
        </p>
      </div>

      {/* Tutorial: Anatomy of the Map */}
      <section className="space-y-6 md:space-y-8">
        <div className="flex items-center gap-3 mb-4 md:mb-6 border-b border-slate-200 pb-3 md:pb-4">
          <div className="bg-teal-100 p-2 rounded-lg text-teal-700">
            <Share2 className="w-5 h-5" />
          </div>
          <h3 className="text-lg md:text-xl font-bold text-slate-800 uppercase tracking-wide">
            Anatomía del Mapeo Funcional
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          
          {/* Concept 1: Mantenimiento (Procesos) - Teal */}
          <div className="bg-gradient-to-br from-white to-teal-50 border border-teal-100 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Share2 className="w-20 h-20 md:w-[100px] md:h-[100px] text-teal-500" />
            </div>
            <div className="relative z-10 space-y-3 md:space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-teal-500 text-white w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full font-bold shadow-lg shadow-teal-500/30 text-sm md:text-base">1</span>
                <h4 className="text-teal-800 font-bold text-base md:text-lg">Mantenimiento Clínico (Proceso)</h4>
              </div>
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-medium">
                Es el <strong>"motor"</strong> psicopatológico. No es el síntoma en sí, sino el mecanismo funcional que perpetúa el sufrimiento (ej. <em>Evitación Experiencial, Rumiación, Intolerancia a la Incertidumbre</em>). Es transdiagnóstico porque un mismo proceso alimenta múltiples trastornos.
              </p>
            </div>
          </div>

          {/* Concept 2: Diana Terapéutica - Indigo/Mix */}
          <div className="bg-gradient-to-br from-white to-indigo-50 border border-indigo-100 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Target className="w-20 h-20 md:w-[100px] md:h-[100px] text-indigo-500" />
            </div>
            <div className="relative z-10 space-y-3 md:space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-indigo-500 text-white w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full font-bold shadow-lg shadow-indigo-500/30 text-sm md:text-base">2</span>
                <h4 className="text-indigo-800 font-bold text-base md:text-lg">Diana Terapéutica</h4>
              </div>
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-medium">
                Es la <strong>variable específica</strong> que la intervención pretende modificar. Si el proceso es "Rumiación", la diana puede ser el "Control Atencional" o la "Metacognición". El éxito de la terapia se mide por el cambio en esta variable, no solo por la reducción de síntomas.
              </p>
            </div>
          </div>

           {/* Concept 3: Eje Diagnóstico - Violet (formerly Amber) */}
           <div className="bg-gradient-to-br from-white to-violet-50 border border-violet-100 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Brain className="w-20 h-20 md:w-[100px] md:h-[100px] text-violet-500" />
            </div>
            <div className="relative z-10 space-y-3 md:space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-violet-500 text-white w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full font-bold shadow-lg shadow-violet-500/30 text-sm md:text-base">3</span>
                <h4 className="text-violet-800 font-bold text-base md:text-lg">Eje Diagnóstico (Superficie)</h4>
              </div>
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-medium">
                Representa las etiquetas nosológicas tradicionales (DSM-5 / CIE-11). En este modelo, los trastornos son la <strong>"manifestación superficial"</strong> de los procesos subyacentes. Usamos el color <span className="text-violet-600 font-bold">Violeta</span> para evocar complejidad e introspección.
              </p>
            </div>
          </div>

          {/* Concept 4: Mecanismo de Cambio - Emerald */}
          <div className="bg-gradient-to-br from-white to-emerald-50 border border-emerald-100 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Compass className="w-20 h-20 md:w-[100px] md:h-[100px] text-emerald-500" />
            </div>
            <div className="relative z-10 space-y-3 md:space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-emerald-500 text-white w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full font-bold shadow-lg shadow-emerald-500/30 text-sm md:text-base">4</span>
                <h4 className="text-emerald-800 font-bold text-base md:text-lg">Mecanismo de Intervención</h4>
              </div>
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-medium">
                Es la <strong>lógica clínica</strong> mediante la cual una técnica produce el cambio (ej. <em>Habituación, Reestructuración, Defusión</em>). Define el "cómo" y el "por qué" funciona un tratamiento PBE, sirviendo de brújula terapéutica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIGN Evidence Levels Section */}
      <section className="space-y-6 md:space-y-8">
        <div className="flex items-center gap-3 mb-4 md:mb-6 border-b border-slate-200 pb-3 md:pb-4">
            <div className="bg-blue-100 p-2 rounded-lg text-blue-700">
                <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-800 uppercase tracking-wide">
                Niveles de Evidencia (Sistema SIGN)
            </h3>
        </div>
        
        <div className="bg-slate-50 border border-slate-200 rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-10 space-y-6">
            <p className="text-slate-700 text-xs md:text-sm mb-4 font-medium">
                Antes de otorgar un grado (A, B, C), se evalúa la calidad metodológica de los estudios individuales. El sistema SIGN utiliza los siguientes códigos:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 flex items-start gap-4 shadow-sm">
                    <span className="bg-slate-800 text-white font-mono text-[10px] md:text-xs px-2 py-1 rounded shrink-0">1++</span>
                    <div>
                        <h5 className="font-bold text-slate-800 text-sm">Alta Calidad (Metanálisis / ECAs)</h5>
                        <p className="text-[10px] md:text-xs text-slate-600 mt-1 font-medium">Metaanálisis, revisiones sistemáticas de ensayos clínicos o ensayos clínicos con <strong>muy bajo riesgo de sesgo</strong>.</p>
                    </div>
                </div>

                <div className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 flex items-start gap-4 shadow-sm">
                    <span className="bg-slate-600 text-white font-mono text-[10px] md:text-xs px-2 py-1 rounded shrink-0">1+</span>
                    <div>
                        <h5 className="font-bold text-slate-800 text-sm">Calidad Moderada (ECAs bien realizados)</h5>
                        <p className="text-[10px] md:text-xs text-slate-600 mt-1 font-medium">Metaanálisis, revisiones o ensayos clínicos con <strong>bajo riesgo de sesgo</strong>.</p>
                    </div>
                </div>

                <div className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 flex items-start gap-4 opacity-80">
                    <span className="bg-slate-500 text-white font-mono text-[10px] md:text-xs px-2 py-1 rounded shrink-0">1-</span>
                    <div>
                        <h5 className="font-bold text-slate-700 text-sm">Riesgo de Sesgo Alto</h5>
                        <p className="text-[10px] md:text-xs text-slate-500 mt-1 font-medium">Metaanálisis, revisiones o ensayos clínicos con <strong>alto riesgo de sesgo</strong>.</p>
                    </div>
                </div>

                <div className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 flex items-start gap-4 opacity-80">
                    <span className="bg-slate-200 text-slate-700 font-mono text-[10px] md:text-xs px-2 py-1 rounded shrink-0">2++</span>
                    <div>
                        <h5 className="font-bold text-slate-700 text-sm">Estudios Observacionales</h5>
                        <p className="text-[10px] md:text-xs text-slate-500 mt-1 font-medium">Revisiones sistemáticas de estudios de cohortes y de casos y controles de alta o moderada calidad.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Evidence Levels Section */}
      <section className="space-y-6 md:space-y-8">
        <div className="flex items-center gap-3 mb-4 md:mb-6 border-b border-slate-200 pb-3 md:pb-4">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-700">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-lg md:text-xl font-bold text-slate-800 uppercase tracking-wide">
            Grados de Recomendación (Fonseca, 2021)
          </h3>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            
            {/* Grade A */}
            <div className="space-y-3 md:space-y-4 p-2 md:p-4">
              <div className="flex items-center gap-3">
                 <div className="bg-emerald-100 text-emerald-700 p-2 md:p-3 rounded-xl">
                    <BarChart3 className="w-5 h-5 md:w-6 md:h-6" />
                 </div>
                 <div>
                    <h4 className="font-black text-emerald-700 text-lg md:text-xl">GRADO A</h4>
                    <span className="text-[9px] md:text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Recomendación Fuerte</span>
                 </div>
              </div>
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-medium">
                Requiere al menos un metaanálisis, revisión sistemática o ensayo clínico calificado como <strong>1++</strong> y directamente aplicable a la población objeto; o un volumen de evidencia científica compuesto por estudios calificados como <strong>1+</strong>.
              </p>
              <div className="flex gap-2 flex-wrap">
                 <span className="text-[9px] md:text-[10px] bg-emerald-50 text-emerald-700 px-2 py-1 rounded font-mono font-bold">Req: 1++</span>
                 <span className="text-[9px] md:text-[10px] bg-emerald-50 text-emerald-700 px-2 py-1 rounded font-mono font-bold">Req: 1+</span>
              </div>
            </div>

            {/* Grade B */}
            <div className="space-y-3 md:space-y-4 p-2 md:p-4 pt-6 md:pt-4 lg:pt-4">
              <div className="flex items-center gap-3">
                 <div className="bg-teal-100 text-teal-700 p-2 md:p-3 rounded-xl">
                    <Microscope className="w-5 h-5 md:w-6 md:h-6" />
                 </div>
                 <div>
                    <h4 className="font-black text-teal-700 text-lg md:text-xl">GRADO B</h4>
                    <span className="text-[9px] md:text-[10px] font-bold text-teal-600 uppercase tracking-widest">Recomendación Modesta</span>
                 </div>
              </div>
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-medium">
                Volumen de evidencia científica compuesta por estudios calificados como <strong>2++</strong>, o extrapolación de estudios calificados como <strong>1++</strong> o <strong>1+</strong>. Indica resultados positivos pero requiere más replicación.
              </p>
              <div className="flex gap-2 flex-wrap">
                 <span className="text-[9px] md:text-[10px] bg-teal-50 text-teal-700 px-2 py-1 rounded font-mono font-bold">Req: 2++</span>
                 <span className="text-[9px] md:text-[10px] bg-teal-50 text-teal-700 px-2 py-1 rounded font-mono font-bold">Extrapolación 1+</span>
              </div>
            </div>

            {/* Grade C / Experimental */}
            <div className="space-y-3 md:space-y-4 p-2 md:p-4 pt-6 md:pt-4 lg:pt-4">
              <div className="flex items-center gap-3">
                 <div className="bg-slate-100 text-slate-600 p-2 md:p-3 rounded-xl">
                    <BookOpen className="w-5 h-5 md:w-6 md:h-6" />
                 </div>
                 <div>
                    <h4 className="font-black text-slate-700 text-lg md:text-xl">GRADO C</h4>
                    <span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest">Opinión de Expertos</span>
                 </div>
              </div>
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-medium">
                Evidencia científica compuesta por estudios calificados como <strong>2+</strong>, o extrapolación de estudios calificados como <strong>2++</strong>. También incluye comités de expertos.
              </p>
              <div className="flex gap-2 flex-wrap">
                 <span className="text-[9px] md:text-[10px] bg-slate-50 text-slate-600 px-2 py-1 rounded font-mono font-bold">Req: 2+</span>
                 <span className="text-[9px] md:text-[10px] bg-slate-50 text-slate-600 px-2 py-1 rounded font-mono font-bold">Expertos (4)</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visual Footer */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl md:rounded-3xl p-6 md:p-8 text-center space-y-3 md:space-y-4">
          <p className="text-slate-600 text-xs md:text-sm font-medium italic max-w-2xl mx-auto">
            "El objetivo del mapeo no es solo reducir síntomas, sino intervenir sobre los procesos nucleares que mantienen la rigidez psicológica y devolver la flexibilidad al paciente."
          </p>
          <div className="flex flex-col items-center gap-2">
            <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Basado en Fonseca-Pedrero et al. (2021) • Tratamientos Psicológicos Empíricamente Apoyados
            </span>
            <div className="flex items-center gap-1 text-[8px] md:text-[9px] text-emerald-700/60 font-mono">
                <CheckCircle2 size={10} /> Sistema SIGN Compliance
            </div>
          </div>
      </div>

    </div>
  );
};

export default ProtocolGuide;