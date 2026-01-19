import React from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onAccept: () => void;
}

const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onAccept }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade">
      <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="bg-slate-50 p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Aviso Importante y Ética de Uso</h2>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-4 overflow-y-auto max-h-[60vh]">
          <p className="text-slate-700 text-sm leading-relaxed text-justify font-medium">
            Esta aplicación es una herramienta de consulta fundamentada en bibliografía científica y técnica. Su propósito es <strong>estrictamente informativo y de apoyo documental</strong>, por lo que <strong>no sustituye la evaluación, el diagnóstico ni el criterio clínico</strong> de un profesional de la salud.
          </p>
          <p className="text-slate-700 text-sm leading-relaxed text-justify font-medium">
            El uso de este recurso no establece una relación profesional psicólogo-consultante. Le recomendamos no tomar decisiones sobre su salud mental basadas exclusivamente en esta información y buscar siempre la valoración personalizada de un profesional colegiado.
          </p>
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl">
             <p className="text-rose-700 text-xs font-bold text-center">
               Si se encuentra en una situación de crisis, por favor acuda inmediatamente a los servicios de emergencia de su localidad.
             </p>
          </div>
        </div>

        {/* Footer / Action */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-center">
          <button
            onClick={onAccept}
            className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-teal-500/20 transition-all active:scale-95 flex items-center gap-2 w-full justify-center md:w-auto"
          >
            <CheckCircle2 className="w-5 h-5" />
            Entiendo y Acepto las Condiciones
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;