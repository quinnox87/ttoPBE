
import { DisorderMap, Process, TreatmentMap } from './types';

export const DISORDER_DESCRIPTIONS: DisorderMap = {
  // 1. Trastornos del Espectro de la Ansiedad y Miedo
  "Trastorno de Ansiedad Generalizada (TAG)": { 
    category: "Espectro de la Ansiedad y Miedo",
    desc: "Estado de tensión y aprensión persistente ante múltiples eventos cotidianos, donde el paciente siente que no puede frenar el flujo de preocupaciones.", 
    pbe: "TCC (Protocolo de Borkovec) (A), Terapia Metacognitiva (A), Relajación Aplicada (A)." 
  },
  "Trastorno de Pánico": { 
    category: "Espectro de la Ansiedad y Miedo",
    desc: "Aparición súbita de terror intenso acompañado de síntomas físicos (taquicardia, asfixia) y la sensación de muerte inminente o pérdida de control.", 
    pbe: "TCC (Control de Pánico de Barlow) (A), Exposición Interoceptiva (A)." 
  },
  "Agorafobia": { 
    category: "Espectro de la Ansiedad y Miedo",
    desc: "Miedo intenso a encontrarse en lugares o situaciones donde escapar sea difícil o donde no se pueda recibir ayuda en caso de un ataque de pánico.", 
    pbe: "Exposición en Vivo (A), TCC (A)." 
  },
  "Fobia Social": { 
    category: "Espectro de la Ansiedad y Miedo",
    desc: "Temor acusado a situaciones sociales en las que la persona pueda ser examinada o juzgada negativamente por otros.", 
    pbe: "TCC (Heimberg) (A), Terapia Cognitiva (Clark & Wells) (A)." 
  },
  "Fobia Específica": { 
    category: "Espectro de la Ansiedad y Miedo",
    desc: "Miedo irracional y desproporcionado ante objetos o situaciones concretas (animales, alturas, sangre, etc.).", 
    pbe: "Exposición en Vivo (A), Tensión Aplicada (para sangre/inyecciones) (A)." 
  },
  "Trastorno de Ansiedad por Separación": { 
    category: "Espectro de la Ansiedad y Miedo",
    desc: "Ansiedad excesiva e inapropiada para el nivel de desarrollo respecto al alejamiento de las figuras de mayor apego.", 
    pbe: "TCC (Coping Cat) (A), Entrenamiento a Padres (B)." 
  },

  // 2. Trastornos Obsesivo-Compulsivos y Relacionados
  "Trastorno Obsesivo-Compulsivo (TOC)": { 
    category: "Obsesivo-Compulsivos y Relacionados",
    desc: "Presencia de pensamientos intrusivos y no deseados (obsesiones) que generan malestar, y conductas repetitivas (compulsiones) para neutralizar dicho malestar.", 
    pbe: "Exposición con Prevención de Respuesta (EPR) (A), Terapia Cognitiva (A)." 
  },
  "Trastorno de Dismorfia Corporal": { 
    category: "Obsesivo-Compulsivos y Relacionados",
    desc: "Preocupación persistente por defectos imaginarios o leves en la apariencia física que causa un deterioro significativo.", 
    pbe: "TCC Centrada en la Apariencia (A), EPR (B)." 
  },
  "Trastorno de Acumulación": { 
    category: "Obsesivo-Compulsivos y Relacionados",
    desc: "Dificultad persistente para deshacerse de pertenencias, independientemente de su valor real, debido a una necesidad percibida de guardarlas.", 
    pbe: "TCC Especializada en Acumulación (Steketee & Frost) (A)." 
  },
  "Tricotilomanía / Excoriación": { 
    category: "Obsesivo-Compulsivos y Relacionados",
    desc: "Conductas repetitivas de arrancarse el cabello o dañarse la piel, a menudo como mecanismo de regulación de tensión.", 
    pbe: "Entrenamiento en Inversión del Hábito (HRT) (A), ACT (B)." 
  },

  // 3. Trastornos Relacionados con el Trauma y el Estrés
  "Trastorno de Estrés Postraumático (TEPT)": { 
    category: "Trauma y Estrés",
    desc: "Reacciones de reexperimentación, evitación y activación tras haber estado expuesto a un evento mortal o gravemente lesivo.", 
    pbe: "Exposición Prolongada (A), Terapia de Procesamiento Cognitivo (A), EMDR (A)." 
  },
  "Trastorno de Estrés Agudo": { 
    category: "Trauma y Estrés",
    desc: "Variante de corta duración del TEPT que ocurre inmediatamente después de un suceso traumático.", 
    pbe: "TCC Centrada en el Trauma (A)." 
  },
  "Trastornos de Adaptación": { 
    category: "Trauma y Estrés",
    desc: "Respuesta emocional o conductual desproporcionada ante un estresante identificable (divorcio, despido, mudanza).", 
    pbe: "Intervención en Crisis (B), TCC Breve (B)." 
  },
  "Duelo Complicado / Persistente": { 
    category: "Trauma y Estrés",
    desc: "Reacción de pérdida que se cronifica, impidiendo al individuo retomar su funcionamiento vital tras el fallecimiento de un ser querido.", 
    pbe: "Terapia de Duelo Complicado (Shear) (A), TCC (B)." 
  },

  // 4. Trastornos del Estado de Ánimo
  "Depresión Mayor": { 
    category: "Estado de Ánimo",
    desc: "Episodio de al menos dos semanas de ánimo bajo, pérdida de interés (anhedonia) y alteraciones en el sueño, apetito y energía.", 
    pbe: "Activación Conductual (A), TCC (A), Terapia Interpersonal (A)." 
  },
  "Distimia (Depresión Persistente)": { 
    category: "Estado de Ánimo",
    desc: "Estado de ánimo depresivo crónico que dura la mayor parte del día durante al menos dos años.", 
    pbe: "CBASP (Sistema de Análisis Cognitivo Conductual) (A), Farmacoterapia combinada (A)." 
  },
  "Trastorno Bipolar I y II": { 
    category: "Estado de Ánimo",
    desc: "Alternancia de episodios depresivos con fases de euforia o irritabilidad extrema (manía o hipomanía).", 
    pbe: "Psicoeducación (A), Terapia Centrada en la Familia (A), IPSRT (Ritmos Sociales) (B)." 
  },
  "Trastorno de Desregulación Disruptiva": { 
    category: "Estado de Ánimo",
    desc: "Irritabilidad crónica y persistente con berrinches frecuentes y desproporcionados.", 
    pbe: "Manejo Conductual para Padres (A), TCC (B)." 
  },

  // 5. Trastornos de la Conducta Alimentaria (TCA)
  "Anorexia Nerviosa": { 
    category: "Conducta Alimentaria",
    desc: "Restricción voluntaria de la ingesta que conduce a un peso corporal significativamente bajo, acompañada de un miedo intenso a ganar peso.", 
    pbe: "TCC-E (A), MANTRA (B), FBT (Familia) para adolescentes (A)." 
  },
  "Bulimia Nerviosa": { 
    category: "Conducta Alimentaria",
    desc: "Episodios recurrentes de atracones seguidos de conductas compensatorias inapropiadas (vómitos, laxantes, ejercicio excesivo).", 
    pbe: "TCC-E (A), Autoayuda Guiada (A)." 
  },
  "Trastorno por Atracón": { 
    category: "Conducta Alimentaria",
    desc: "Consumo de grandes cantidades de comida en poco tiempo con sensación de pérdida de control, pero sin conductas compensatorias.", 
    pbe: "TCC-E (A), Terapia Interpersonal (B)." 
  },
  "Pica / Trastorno de Rumiación": { 
    category: "Conducta Alimentaria",
    desc: "Ingesta de sustancias no nutritivas o la regurgitación repetida de alimentos.", 
    pbe: "Intervenciones Conductuales (A)." 
  },

  // 6. Trastornos de la Personalidad
  "Paranoide": { 
    category: "Personalidad (Grupo A)",
    desc: "Patrón de desconfianza y suspicacia generalizada hacia los demás, cuyas intenciones se interpretan como malévolas.", 
    pbe: "Terapia Cognitiva (B)." 
  },
  "Esquizoide": { 
    category: "Personalidad (Grupo A)",
    desc: "Desapego de las relaciones sociales y una gama restringida de expresión emocional en entornos interpersonales.", 
    pbe: "Entrenamiento en Habilidades Sociales (C)." 
  },
  "Esquizotípico": { 
    category: "Personalidad (Grupo A)",
    desc: "Deficiencias sociales marcadas por malestar agudo en las relaciones íntimas, distorsiones cognitivas y comportamiento excéntrico.", 
    pbe: "TCC (B), Habilidades Sociales (B)." 
  },
  "Antisocial": { 
    category: "Personalidad (Grupo B)",
    desc: "Desprecio y violación de los derechos de los demás, falta de empatía y fracaso para adaptarse a las normas sociales.", 
    pbe: "Manejo de Contingencias (C), Terapia Multisistémica (para jóvenes) (A)." 
  },
  "Límite (Borderline)": { 
    category: "Personalidad (Grupo B)",
    desc: "Inestabilidad extrema en las relaciones, la autoimagen y los afectos, junto con una impulsividad marcada.", 
    pbe: "DBT (A), Terapia de Esquemas (A), Mentalización (MBT) (A)." 
  },
  "Histriónico": { 
    category: "Personalidad (Grupo B)",
    desc: "Emocionalidad excesiva y búsqueda constante de atención.", 
    pbe: "Psicoterapia Analítica Funcional (FAP) (C)." 
  },
  "Narcisista": { 
    category: "Personalidad (Grupo B)",
    desc: "Patrón de grandeza, necesidad de admiración y falta de empatía.", 
    pbe: "Terapia de Esquemas (B)." 
  },
  "Evitativo": { 
    category: "Personalidad (Grupo C)",
    desc: "Sentimientos de inadecuación, hipersensibilidad a la evaluación negativa y evitación de la interacción social.", 
    pbe: "TCC (B), Terapia de Esquemas (B)." 
  },
  "Dependiente": { 
    category: "Personalidad (Grupo C)",
    desc: "Necesidad dominante y excesiva de ser cuidado, lo que lleva a un comportamiento sumiso y miedo a la separación.", 
    pbe: "Terapia de Esquemas (B), TCC (B)." 
  },
  "Obsesivo-Compulsivo (Personalidad)": { 
    category: "Personalidad (Grupo C)",
    desc: "Preocupación por el orden, el perfeccionismo y el control mental e interpersonal a expensas de la flexibilidad.", 
    pbe: "TCC (B), RO-DBT (B)." 
  },

  // 7. Otros Espectros Clínicos
  "Trastorno de Síntomas Somáticos": { 
    category: "Otros Espectros Clínicos",
    desc: "Preocupación excesiva por síntomas físicos que causan angustia, independientemente de si hay una causa médica clara.", 
    pbe: "TCC para Somatización (A)." 
  },
  "Trastorno de Ansiedad por Enfermedad": { 
    category: "Otros Espectros Clínicos",
    desc: "Preocupación por padecer o contraer una enfermedad grave, con mínimos síntomas somáticos.", 
    pbe: "TCC (A)." 
  },
  "Trastorno de Conversión": { 
    category: "Otros Espectros Clínicos",
    desc: "Síntomas de alteración de la función motora o sensorial que no concuerdan con patologías neurológicas conocidas.", 
    pbe: "TCC (B), Fisioterapia conductual (B)." 
  },
  "Trastornos Disociativos": { 
    category: "Otros Espectros Clínicos",
    desc: "Interrupción de la integración normal de la conciencia, la memoria, la identidad o la percepción del entorno.", 
    pbe: "Terapia Centrada en Fases (ISSTD) (B)." 
  },
  "TDAH en Adultos": { 
    category: "Otros Espectros Clínicos",
    desc: "Dificultades persistentes de atención, desorganización e impulsividad que afectan la vida laboral y relacional.", 
    pbe: "TCC para TDAH (Safren) (A), Entrenamiento en Funciones Ejecutivas (A)." 
  },
  "Autismo de Alto Funcionamiento (TEA)": { 
    category: "Otros Espectros Clínicos",
    desc: "Dificultades en la comunicación social recíproca y presencia de patrones de conducta o intereses restrictivos y repetitivos.", 
    pbe: "Entrenamiento en Habilidades Sociales (A), TCC (para ansiedad comórbida) (A)." 
  },
  "Trastornos por Consumo de Sustancias": { 
    category: "Otros Espectros Clínicos",
    desc: "Patrón patológico de consumo que genera deterioro o malestar significativo y pérdida de control sobre la sustancia.", 
    pbe: "Entrevista Motivacional (A), Prevención de Recaídas (A), Manejo de Contingencias (A)." 
  },
  "Juego Patológico": { 
    category: "Otros Espectros Clínicos",
    desc: "Comportamiento de juego persistente y recurrente que desestabiliza la vida personal, familiar o profesional.", 
    pbe: "TCC (A)." 
  },
  "Psicosis": { 
      category: "Espectro Psicótico",
      desc: "Alteración de la percepción con alucinaciones, delirios o síntomas negativos.",
      pbe: "TCC para la Psicosis (A), Intervenciones Familiares (A)."
  }
};

export const TREATMENT_DESCRIPTIONS: TreatmentMap = {
  // 1. Terapias de Tercera Generación y Contextuales
  "ACT": {
    category: "Terapias de Tercera Generación y Contextuales",
    desc: "La Terapia de Aceptación y Compromiso utiliza procesos de aceptación y mindfulness para aumentar la flexibilidad psicológica."
  },
  "FAP": {
    category: "Terapias de Tercera Generación y Contextuales",
    desc: "Psicoterapia Analítica Funcional: Intervención que utiliza la relación terapeuta-paciente en sesión para identificar y moldear conductas clínicamente relevantes en tiempo real, ideal para problemas de Identidad y Relación."
  },
  "Activación Conductual": {
    category: "Terapias de Tercera Generación y Contextuales",
    desc: "Protocolo específico para romper el ciclo de la Depresión mediante la monitorización y programación de actividades que generen placer o dominio, combatiendo la Baja Tasa de Refuerzo."
  },
  "DBT": {
    category: "Terapias de Tercera Generación y Contextuales",
    desc: "Terapia Dialéctico Conductual: entrenamiento en habilidades de regulación emocional y mindfulness."
  },
  "MBCT": {
    category: "Terapias de Tercera Generación y Contextuales",
    desc: "Terapia Cognitiva Basada en Mindfulness: Programa diseñado para prevenir recaídas depresivas, enseñando al paciente a descentrarse de los pensamientos de Rumiación."
  },
  "CFT": {
    category: "Terapias de Tercera Generación y Contextuales",
    desc: "Terapia Centrada en la Compasión: Terapia centrada en la compasión para pacientes con altos niveles de Autocrítica Severa y Vergüenza, trabajando sobre los sistemas de regulación afectiva."
  },
  "MBT": {
    category: "Terapias de Tercera Generación y Contextuales",
    desc: "Tratamiento Basado en la Mentalización para mejorar la capacidad de entender estados mentales propios y ajenos."
  },
  "RO-DBT": {
    category: "Terapias de Tercera Generación y Contextuales",
    desc: "Radically Open DBT: tratamiento para trastornos de sobrecontrol enfocado en la apertura y conexión social."
  },

  // 2. Intervenciones Cognitivas Especializadas
  "Entrenamiento en Inoculación de Estrés": {
    category: "Intervenciones Cognitivas Especializadas",
    desc: "Procedimiento de Meichenbaum que enseña habilidades de afrontamiento (relajación, autoinstrucciones) antes de exponerse a situaciones estresantes."
  },
  "Terapia de Resolución de Problemas": {
    category: "Intervenciones Cognitivas Especializadas",
    desc: "Entrenamiento estructurado para mejorar la Orientación Positiva al Problema y la generación de alternativas eficaces ante conflictos."
  },
  "TREC": {
    category: "Intervenciones Cognitivas Especializadas",
    desc: "Terapia Racional Emotiva Conductual: Modelo de Ellis centrado en la detección y debate de creencias irracionales de exigencia absoluta (deberías)."
  },
  "Terapia Cognitiva de Procesamiento": {
    category: "Intervenciones Cognitivas Especializadas",
    desc: "Específica para el trauma, se enfoca en modificar los 'puntos de atasco' o creencias alteradas sobre seguridad, confianza y valía tras un evento traumático."
  },
  "TCC Beck": {
    category: "Intervenciones Cognitivas Especializadas",
    desc: "Modelo cognitivo clásico orientado a la reestructuración de pensamientos y esquemas desadaptativos."
  },
  "Terapia Metacognitiva": {
    category: "Intervenciones Cognitivas Especializadas",
    desc: "Intervención sobre los procesos de pensamiento (rumiación, preocupación) y creencias sobre la mente."
  },
  "Terapia de Esquemas": {
    category: "Intervenciones Cognitivas Especializadas",
    desc: "Modificación de patrones emocionales profundos originados por necesidades infantiles no cubiertas."
  },
  "Rehabilitación Cognitiva": {
     category: "Intervenciones Cognitivas Especializadas",
     desc: "Entrenamiento en funciones ejecutivas como la flexibilidad cognitiva (set-shifting)."
  },

  // 3. Protocolos Transdiagnósticos y Grupales
  "Protocolo Unificado (UP) de Barlow": {
    category: "Protocolos Transdiagnósticos y Grupales",
    desc: "Intervención diseñada para tratar cualquier trastorno emocional (ansiedad/depresión) trabajando directamente sobre la Evitación Experiencial y la Intolerancia al Malestar."
  },
  "Entrenamiento en Habilidades Sociales (EHS)": {
    category: "Protocolos Transdiagnósticos y Grupales",
    desc: "Conjunto de técnicas (role-playing, modelado) para reducir la Inhibición Conductual y mejorar la eficacia interpersonal."
  },
  "Terapia de Interacción Padres-Hijos": {
    category: "Protocolos Transdiagnósticos y Grupales",
    desc: "Intervención para trastornos de conducta donde se trabaja la relación de apego y el manejo de contingencias en vivo."
  },
  "Terapia Interpersonal (IPT)": {
    category: "Protocolos Transdiagnósticos y Grupales",
    desc: "Enfoque centrado en resolver conflictos interpersonales actuales y transiciones de rol."
  },

  // 4. Intervenciones para Trastornos de la Conducta Alimentaria y Salud
  "Terapia Cognitivo-Conductual Mejorada (TCC-E)": {
    category: "Intervenciones para TCA y Salud",
    desc: "Protocolo de Fairburn específico para todos los TCA, que aborda la Sobrevaloración del Control de la Ingesta y el Perfeccionismo."
  },
  "Terapia Familiar Modelo Maudsley": {
    category: "Intervenciones para TCA y Salud",
    desc: "Intervención donde los padres asumen inicialmente el control de la recuperación nutricional en casos de anorexia adolescente."
  },
  "ACT para Dolor Crónico": {
    category: "Intervenciones para TCA y Salud",
    desc: "Adaptación de ACT para mejorar la flexibilidad ante el dolor físico y reducir la Evitación Interoceptiva."
  },

  // 5. Intervenciones de Regulación y Control de Impulsos
  "Entrenamiento en Reversión de Hábitos": {
    category: "Intervenciones de Regulación y Control de Impulsos",
    desc: "Técnica de elección para tics, tricotilomanía y excoriación, centrada en la detección de señales tempranas y la ejecución de una respuesta competitiva."
  },
  "Terapia de Exposición a Pistas": {
    category: "Intervenciones de Regulación y Control de Impulsos",
    desc: "Utilizada en adicciones para exponer al paciente a estímulos relacionados con el consumo sin que este se produzca, trabajando la Extinción de la respuesta condicionada."
  },
  "Programa de Prevención de Recaídas": {
    category: "Intervenciones de Regulación y Control de Impulsos",
    desc: "Entrenamiento en la identificación de situaciones de alto riesgo y el manejo de la 'violación de la abstinencia'."
  },
  "Manejo de Contingencias": {
    category: "Intervenciones de Regulación y Control de Impulsos",
    desc: "Uso de refuerzos inmediatos para premiar conductas saludables competitivas con el consumo."
  },

  // 6. Técnicas y Procedimientos Específicos
  "Desensibilización Sistemática": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Técnica clásica que combina la relajación con la exposición imaginaria para reducir respuestas de ansiedad condicionada."
  },
  "Entrenamiento en Autoinstrucciones": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Técnica para modificar el diálogo interno durante la ejecución de tareas, útil en impulsividad y Déficits de Resolución de Problemas."
  },
  "Técnicas de Biofeedback": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Uso de instrumentación para que el paciente aprenda a controlar voluntariamente funciones fisiológicas (como la variabilidad cardíaca) ante la Reactividad Autonómica."
  },
  "Silla Vacía": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Procedimientos de la Terapia Focalizada en la Emoción para procesar 'asuntos inconclusos' y mejorar la integración emocional."
  },
  "Exposición Prolongada": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Abordaje centrado en el procesamiento emocional de eventos traumáticos mediante la exposición gradual."
  },
  "EPR": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Exposición con Prevención de Respuesta: enfrenta estímulos obsesivos impidiendo rituales para lograr habituación."
  },
  "EMDR": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Procesamiento por Desensibilización mediante Movimientos Oculares para integrar memorias traumáticas."
  },
  "Exposición Interoceptiva": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Técnica que induce sensaciones físicas temidas para romper la asociación con el peligro."
  },
  "Entrevista Motivacional": {
    category: "Técnicas y Procedimientos Específicos",
    desc: "Método clínico para fortalecer el compromiso interno hacia el cambio de hábitos."
  },
  "TCC para la Psicosis": {
     category: "Técnicas y Procedimientos Específicos",
     desc: "Adaptación de la TCC para abordar delirios y alucinaciones mediante la normalización y prueba de realidad."
  },
  "TCC para Somatización": {
     category: "Técnicas y Procedimientos Específicos",
     desc: "Reatribución de síntomas físicos y reducción de conductas de comprobación."
  }
};

export const PROCESSES: Process[] = [
  { id: '1', categoria: "Regulación Emocional", titulo: "Evitación Experiencial", motor: "Escape activo de eventos privados (emociones, recuerdos) para alivio inmediato, bloqueando la habituación.", variable: "Flexibilidad Psicológica", superficie: ["Fobia Social", "Trastorno de Estrés Postraumático (TEPT)", "Depresión Mayor", "Anorexia Nerviosa", "Trastorno de Estrés Agudo", "Trastornos de Adaptación"], herramientas: [{t:"Exposición Prolongada", g:"A", l:"Habituación."}, {t:"ACT", g:"A", l:"Aceptación."}] },
  { id: '2', categoria: "Metacognición y Atención", titulo: "Rumiación / Preocupación", motor: "Pensamiento repetitivo focalizado en el malestar como evitación cognitiva de emociones profundas.", variable: "Control Atencional", superficie: ["Depresión Mayor", "Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Pánico", "Distimia (Depresión Persistente)", "Trastorno de Ansiedad por Enfermedad"], herramientas: [{t:"Activación Conductual", g:"A", l:"Foco externo."}, {t:"Terapia Metacognitiva", g:"B", l:"Desfusión."}] },
  { id: '3', categoria: "Regulación Emocional", titulo: "Desregulación Emocional", motor: "Dificultad para modular respuestas afectivas intensas ante el estrés.", variable: "Modulación Afectiva", superficie: ["Límite (Borderline)", "Psicosis", "Bulimia Nerviosa", "Trastorno de Desregulación Disruptiva", "Trastorno Bipolar I y II"], herramientas: [{t:"DBT", g:"A", l:"Regulación."}, {t:"MBT", g:"A", l:"Mentalización."}] },
  { id: '4', categoria: "Cognición y Procesamiento", titulo: "Intolerancia Incertidumbre", motor: "Sesgo donde la falta de certeza es catastrófica.", variable: "Umbral de Seguridad", superficie: ["Trastorno Obsesivo-Compulsivo (TOC)", "Trastorno de Ansiedad Generalizada (TAG)"], herramientas: [{t:"EPR", g:"A", l:"Exposición duda."}, {t:"TCC Beck", g:"A", l:"Probabilidades."}] },
  { id: '5', categoria: "Conducta y Evitación", titulo: "Baja Tasa de Refuerzo", motor: "Extinción de conducta por falta de contingencias ambientales positivas.", variable: "Tasa de Refuerzo", superficie: ["Depresión Mayor", "Psicosis", "Distimia (Depresión Persistente)"], herramientas: [{t:"Activación Conductual", g:"A", l:"Reestablecimiento."}] },
  { id: '6', categoria: "Imagen Corporal y Alimentación", titulo: "Perfeccionismo Clínico", motor: "Autoestima dependiente de estándares rígidos.", variable: "Autoestima Flexible", superficie: ["Anorexia Nerviosa", "Trastorno Obsesivo-Compulsivo (TOC)", "Obsesivo-Compulsivo (Personalidad)"], herramientas: [{t:"TCC Beck", g:"B", l:"Reestructuración."}, {t:"ACT", g:"B", l:"Valores."}] },
  { id: '7', categoria: "Metacognición y Atención", titulo: "Fusión Pensamiento-Acción", motor: "Creer que pensar equivale a actuar.", variable: "Metacognición", superficie: ["Trastorno Obsesivo-Compulsivo (TOC)"], herramientas: [{t:"EPR", g:"A", l:"Prevención."}] },
  { id: '8', categoria: "Regulación Emocional", titulo: "Sensibilidad Ansiedad", motor: "Miedo a las sensaciones físicas interpretadas como peligrosas.", variable: "Tolerancia Interoceptiva", superficie: ["Trastorno de Pánico", "Trastorno de Ansiedad Generalizada (TAG)"], herramientas: [{t:"Exposición Interoceptiva", g:"A", l:"Habituación física."}] },
  { id: '9', categoria: "Relaciones Interpersonales", titulo: "Déficit Mentalización", motor: "Incapacidad para inferir estados mentales ajenos.", variable: "Función Reflexiva", superficie: ["Límite (Borderline)", "Psicosis", "Autismo de Alto Funcionamiento (TEA)"], herramientas: [{t:"MBT", g:"A", l:"Mentalización."}] },
  { id: '10', categoria: "Metacognición y Atención", titulo: "Rigidez Cognitiva", motor: "Dificultad para alternar perspectivas mentales.", variable: "Flexibilidad Mental", superficie: ["Anorexia Nerviosa", "Trastorno Obsesivo-Compulsivo (TOC)", "Autismo de Alto Funcionamiento (TEA)", "Obsesivo-Compulsivo (Personalidad)"], herramientas: [{t:"TCC Beck", g:"B", l:"Alternativas."}] },
  { id: '11', categoria: "Metacognición y Atención", titulo: "Sensibilidad Recompensa", motor: "Impulsividad por gratificación inmediata.", variable: "Control Inhibitorio", superficie: ["Trastornos por Consumo de Sustancias", "Límite (Borderline)", "Trastorno por Atracón", "TDAH en Adultos"], herramientas: [{t:"Manejo de Contingencias", g:"A", l:"Refuerzo."}] },
  { id: '12', categoria: "Esquemas y Creencias", titulo: "Autocrítica Severa", motor: "Juicio punitivo constante hacia el self.", variable: "Autocompasión", superficie: ["Depresión Mayor", "Trastorno de Estrés Postraumático (TEPT)"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Reparentalización."}] },
  { id: '13', categoria: "Metacognición y Atención", titulo: "Fusión Cognitiva", motor: "Pensamientos tomados como leyes literales.", variable: "Defusión", superficie: ["Fobia Social", "Depresión Mayor"], herramientas: [{t:"ACT", g:"A", l:"Distanciamiento."}] },
  { id: '14', categoria: "Metacognición y Atención", titulo: "Hipervigilancia Amenaza", motor: "Sesgo atencional hacia señales de peligro.", variable: "Atención Selectiva", superficie: ["Trastorno de Estrés Postraumático (TEPT)", "Fobia Social", "Paranoide", "Trastorno de Estrés Agudo"], herramientas: [{t:"Terapia Metacognitiva", g:"B", l:"Foco externo."}] },
  { id: '15', categoria: "Esquemas y Creencias", titulo: "Desesperanza", motor: "Visión negativa del futuro y falta de control.", variable: "Agencia", superficie: ["Depresión Mayor", "Psicosis"], herramientas: [{t:"ACT", g:"A", l:"Compromiso."}] },
  { id: '16', categoria: "Metacognición y Atención", titulo: "Alexitimia", motor: "Dificultad para identificar emociones propias.", variable: "Granularidad", superficie: ["Psicosis", "Trastornos por Consumo de Sustancias", "Autismo de Alto Funcionamiento (TEA)"], herramientas: [{t:"MBT", g:"A", l:"Etiquetado."}] },
  { id: '17', categoria: "Regulación Emocional", titulo: "Labilidad Afectiva", motor: "Cambios rápidos e intensos de humor.", variable: "Estabilidad", superficie: ["Límite (Borderline)", "Psicosis", "Trastorno Bipolar I y II", "Histriónico"], herramientas: [{t:"DBT", g:"A", l:"Regulación."}] },
  { id: '18', categoria: "Identidad y Self", titulo: "Baja Autoeficacia", motor: "Creencia de incapacidad para afrontar demandas.", variable: "Competencia", superficie: ["Depresión Mayor", "Fobia Social"], herramientas: [{t:"Activación Conductual", g:"A", l:"Dominio."}] },
  { id: '19', categoria: "Cognición y Procesamiento", titulo: "Sobregeneralización", motor: "Reglas universales negativas de hechos aislados.", variable: "Lógica", superficie: ["Depresión Mayor", "Trastorno Obsesivo-Compulsivo (TOC)"], herramientas: [{t:"TCC Beck", g:"A", l:"Evidencia."}] },
  { id: '20', categoria: "Conducta y Evitación", titulo: "Aislamiento Funcional", motor: "Evitación social defensiva.", variable: "Pertenencia", superficie: ["Depresión Mayor", "Fobia Social", "Esquizoide", "Evitativo"], herramientas: [{t:"Activación Conductual", g:"A", l:"Re-conexión."}] },
  { id: '21', categoria: "Cognición y Procesamiento", titulo: "Atribución Hostil", motor: "Intenciones ajenas vistas como malvadas.", variable: "Empatía", superficie: ["Psicosis", "Límite (Borderline)", "Paranoide"], herramientas: [{t:"MBT", g:"A", l:"Perspectiva."}] },
  { id: '22', categoria: "Identidad y Self", titulo: "Despersonalización", motor: "Desconexión corporal ante el estrés.", variable: "Conciencia", superficie: ["Trastorno de Estrés Postraumático (TEPT)", "Trastorno de Pánico", "Trastornos Disociativos"], herramientas: [{t:"DBT", g:"A", l:"Grounding."}] },
  { id: '23', categoria: "Cognición y Procesamiento", titulo: "Pensamiento Dicotómico", motor: "Mundo evaluado en blanco o negro.", variable: "Dialéctica", superficie: ["Límite (Borderline)", "Anorexia Nerviosa"], herramientas: [{t:"DBT", g:"A", l:"Síntesis."}] },
  { id: '24', categoria: "Metacognición y Atención", titulo: "Responsabilidad Inflada", motor: "Deber de prevenir daños a toda costa.", variable: "Atribución", superficie: ["Trastorno Obsesivo-Compulsivo (TOC)", "Trastorno de Ansiedad Generalizada (TAG)"], herramientas: [{t:"EPR", g:"A", l:"Duda."}] },
  { id: '25', categoria: "Conducta y Evitación", titulo: "Falta Persistencia", motor: "Abandono ante falta de refuerzo rápido.", variable: "Esfuerzo", superficie: ["Trastornos por Consumo de Sustancias", "Depresión Mayor", "TDAH en Adultos"], herramientas: [{t:"Manejo de Contingencias", g:"A", l:"Refuerzo."}] },
  { id: '26', categoria: "Identidad y Self", titulo: "Escisión (Splitting)", motor: "Incapacidad de integrar rasgos opuestos.", variable: "Integración", superficie: ["Límite (Borderline)"], herramientas: [{t:"MBT", g:"A", l:"Identidad."}] },
  { id: '27', categoria: "Metacognición y Atención", titulo: "Saliencia Aberrante", motor: "Significado extremo a estímulos neutros.", variable: "Saliencia", superficie: ["Psicosis", "Esquizotípico"], herramientas: [{t:"TCC para la Psicosis", g:"A", l:"Realidad."}] },
  { id: '28', categoria: "Identidad y Self", titulo: "Desapego de Valores", motor: "Conducta desconectada de lo importante.", variable: "Valores", superficie: ["Depresión Mayor", "Trastornos por Consumo de Sustancias"], herramientas: [{t:"ACT", g:"A", l:"Valores."}] },
  { id: '29', categoria: "Relaciones Interpersonales", titulo: "Sensibilidad Rechazo", motor: "Miedo extremo al desprecio social.", variable: "Seguridad", superficie: ["Fobia Social", "Límite (Borderline)", "Evitativo", "Narcisista"], herramientas: [{t:"DBT", g:"A", l:"Habilidades."}] },
  { id: '30', categoria: "Cognición y Procesamiento", titulo: "Razonamiento Emocional", motor: "Sentir es igual a saber.", variable: "Objetividad", superficie: ["Trastorno de Pánico", "Fobia Social"], herramientas: [{t:"TCC Beck", g:"A", l:"Hechos."}] },
  { id: '31', categoria: "Metacognición y Atención", titulo: "Metacreencias Negativas", motor: "Creer que el pensamiento es incontrolable.", variable: "Metacognición", superficie: ["Trastorno de Ansiedad Generalizada (TAG)", "Trastorno Obsesivo-Compulsivo (TOC)"], herramientas: [{t:"Terapia Metacognitiva", g:"B", l:"Control."}] },
  { id: '32', categoria: "Relaciones Interpersonales", titulo: "Anhedonia Social", motor: "Falta de placer con los demás.", variable: "Refuerzo", superficie: ["Psicosis", "Depresión Mayor", "Esquizoide"], herramientas: [{t:"Entrenamiento en Habilidades Sociales (EHS)", g:"B", l:"Aproximación."}] },
  { id: '33', categoria: "Esquemas y Creencias", titulo: "Percepción Incontrol", motor: "Nada cambia el fin.", variable: "Locus", superficie: ["Depresión Mayor", "Trastornos por Consumo de Sustancias", "Distimia (Depresión Persistente)"], herramientas: [{t:"Activación Conductual", g:"A", l:"Agencia."}] },
  { id: '34', categoria: "Regulación Emocional", titulo: "Fragmentación Memoria", motor: "Trauma no integrado.", variable: "Memoria", superficie: ["Trastorno de Estrés Postraumático (TEPT)", "Trastorno de Estrés Agudo"], herramientas: [{t:"EMDR", g:"A", l:"Procesamiento."}] },
  { id: '35', categoria: "Identidad y Self", titulo: "Rigidez del Self", motor: "Identidad inamovible.", variable: "Self", superficie: ["Depresión Mayor", "Límite (Borderline)"], herramientas: [{t:"ACT", g:"A", l:"Contexto."}] },
  { id: '36', categoria: "Metacognición y Atención", titulo: "Hiper-reflexividad", motor: "Observación excesiva de lo automático.", variable: "Atención", superficie: ["Psicosis", "Trastorno Obsesivo-Compulsivo (TOC)"], herramientas: [{t:"Terapia Metacognitiva", g:"B", l:"Foco."}] },
  { id: '37', categoria: "Conducta y Evitación", titulo: "Descuento Demora", motor: "Premios inmediatos sobre futuros.", variable: "Inhibición", superficie: ["Trastornos por Consumo de Sustancias", "Juego Patológico", "TDAH en Adultos"], herramientas: [{t:"Manejo de Contingencias", g:"A", l:"Incentivos."}] },
  { id: '38', categoria: "Cognición y Procesamiento", titulo: "Magnificación", motor: "Exageración de amenazas.", variable: "Evaluación", superficie: ["Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Pánico"], herramientas: [{t:"TCC Beck", g:"A", l:"Realismo."}] },
  { id: '39', categoria: "Relaciones Interpersonales", titulo: "Dependencia", motor: "Necesidad de validación constante.", variable: "Autonomía", superficie: ["Trastornos por Consumo de Sustancias", "Depresión Mayor", "Dependiente"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Adulto."}] },
  { id: '40', categoria: "Regulación Emocional", titulo: "Búsqueda Sensaciones", motor: "Necesidad de estímulo para evitar vacío.", variable: "Regulación", superficie: ["Juego Patológico", "Límite (Borderline)", "Antisocial"], herramientas: [{t:"DBT", g:"A", l:"Impulsos."}] },
  { id: '41', categoria: "Conducta y Evitación", titulo: "Déficit Res. Problemas", motor: "Incapacidad de alternativas ante el estrés.", variable: "Ejecución", superficie: ["Depresión Mayor", "Trastornos de Adaptación"], herramientas: [{t:"Activación Conductual", g:"A", l:"Resolución."}] },
  { id: '42', categoria: "Identidad y Self", titulo: "Culpa Autodirigida", motor: "Responsabilidad por lo incontrolable.", variable: "Compasión", superficie: ["Trastorno de Estrés Postraumático (TEPT)", "Depresión Mayor"], herramientas: [{t:"EMDR", g:"A", l:"Perdón."}] },
  { id: '43', categoria: "Metacognición y Atención", titulo: "Memoria Selectiva", motor: "Recuerdo congruente con el ánimo.", variable: "Balance", superficie: ["Depresión Mayor"], herramientas: [{t:"Activación Conductual", g:"A", l:"Datos."}] },
  { id: '44', categoria: "Metacognición y Atención", titulo: "Inercia Cognitiva", motor: "Dificultad de abandonar lo fallido.", variable: "Flexibilidad", superficie: ["Trastorno Obsesivo-Compulsivo (TOC)", "Anorexia Nerviosa", "Autismo de Alto Funcionamiento (TEA)"], herramientas: [{t:"Rehabilitación Cognitiva", g:"B", l:"Set-shifting."}] },
  { id: '45', categoria: "Identidad y Self", titulo: "Comparación Social", motor: "Self basado en estatus externo.", variable: "Autoaceptación", superficie: ["Bulimia Nerviosa", "Fobia Social", "Narcisista"], herramientas: [{t:"ACT", g:"A", l:"Valores."}] },
  { id: '46', categoria: "Cognición y Procesamiento", titulo: "Abstracción Selectiva", motor: "Filtro en lo negativo.", variable: "Filtro", superficie: ["Depresión Mayor", "Anorexia Nerviosa"], herramientas: [{t:"TCC Beck", g:"A", l:"Contexto."}] },
  { id: '47', categoria: "Regulación Emocional", titulo: "Intolerancia Malestar", motor: "Incapacidad de sostener estados aversivos.", variable: "Resiliencia", superficie: ["Trastornos por Consumo de Sustancias", "Trastorno Límite de Personalidad"], herramientas: [{t:"DBT", g:"A", l:"Crisis."}] },
  { id: '48', categoria: "Esquemas y Creencias", titulo: "Atribución Interna", motor: "Fracasos atribuidos al self estable.", variable: "Estilo", superficie: ["Depresión Mayor"], herramientas: [{t:"TCC Beck", g:"A", l:"Atribución."}] },
  { id: '49', categoria: "Cognición y Procesamiento", titulo: "Baja Percepción Riesgo", motor: "Minimización de consecuencias.", variable: "Juicio", superficie: ["Juego Patológico", "Trastornos por Consumo de Sustancias"], herramientas: [{t:"Entrevista Motivacional", g:"A", l:"Funcionalidad."}] },
  { id: '50', categoria: "Conducta y Evitación", titulo: "Inhibición Conductual", motor: "Retirada ante la novedad.", variable: "Aproximación", superficie: ["Fobia Social", "Agorafobia", "Evitativo", "Esquizoide"], herramientas: [{t:"Entrenamiento en Habilidades Sociales (EHS)", g:"A", l:"Exposición."}] },
  { id: '51', categoria: "Esquemas y Creencias", titulo: "Privación Emocional", motor: "Expectativa de que el deseo de apoyo emocional no será satisfecho por los demás.", variable: "Nutrición Emocional", superficie: ["Depresión Mayor", "Límite (Borderline)"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Reparentalización."}] },
  { id: '52', categoria: "Esquemas y Creencias", titulo: "Desconfianza / Abuso", motor: "Expectativa de que los demás lastimarán, abusarán, humillarán, engañarán o manipularán.", variable: "Confianza", superficie: ["Trastorno de Estrés Postraumático (TEPT)", "Límite (Borderline)", "Paranoide"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Reestructuración."}] },
  { id: '53', categoria: "Esquemas y Creencias", titulo: "Vulnerabilidad al Daño", motor: "Miedo exagerado a que una catástrofe inminente ocurra en cualquier momento.", variable: "Seguridad", superficie: ["Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Pánico", "Fobia Específica"], herramientas: [{t:"TCC Beck", g:"A", l:"Probabilidades."}] },
  { id: '54', categoria: "Esquemas y Creencias", titulo: "Apego Confuso (Enmeshment)", motor: "Implicación emocional excesiva y cercanía con personas significativas que impide la autonomía.", variable: "Individuación", superficie: ["Anorexia Nerviosa", "Límite (Borderline)", "Dependiente"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Límites."}] },
  { id: '55', categoria: "Esquemas y Creencias", titulo: "Sometimiento", motor: "Entrega excesiva del control a los demás para evitar represalias o abandono.", variable: "Asertividad", superficie: ["Depresión Mayor", "Fobia Social", "Dependiente"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Autoexpresión."}] },
  { id: '56', categoria: "Esquemas y Creencias", titulo: "Búsqueda de Aprobación", motor: "Énfasis excesivo en obtener la aprobación de los demás a expensas del self auténtico.", variable: "Autenticidad", superficie: ["Bulimia Nerviosa", "Fobia Social", "Narcisista"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Identidad."}] },
  { id: '57', categoria: "Esquemas y Creencias", titulo: "Punición", motor: "Creencia de que las personas deben ser severamente castigadas por sus errores.", variable: "Compasión", superficie: ["Trastorno Obsesivo-Compulsivo (TOC)", "Depresión Mayor"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Perdón."}] },
  { id: '58', categoria: "Esquemas y Creencias", titulo: "Grandiosidad", motor: "Creencia de que uno es superior a los demás y tiene derechos o privilegios especiales.", variable: "Reciprocidad", superficie: ["Límite (Borderline)", "Trastornos por Consumo de Sustancias", "Narcisista"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Empatía."}] },
  { id: '59', categoria: "Esquemas y Creencias", titulo: "Inhibición Emocional", motor: "Restricción excesiva de acciones o sentimientos para evitar desaprobación.", variable: "Expresión", superficie: ["Fobia Social", "Anorexia Nerviosa", "Evitativo"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Espontaneidad."}] },
  { id: '60', categoria: "Esquemas y Creencias", titulo: "Abandono / Inestabilidad", motor: "Percepción de inestabilidad o falta de fiabilidad en quienes brindan apoyo.", variable: "Estabilidad", superficie: ["Límite (Borderline)", "Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Ansiedad por Separación"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Vínculo."}] },
  { id: '61', categoria: "Imagen Corporal y Alimentación", titulo: "Sobrevaloración Ingesta", motor: "Centralidad cognitiva en el control de la alimentación como medida de autovalía.", variable: "Autovalía", superficie: ["Anorexia Nerviosa", "Bulimia Nerviosa", "Trastorno por Atracón"], herramientas: [{t:"Terapia Cognitivo-Conductual Mejorada (TCC-E)", g:"A", l:"Diversificación."}] },
  { id: '62', categoria: "Imagen Corporal y Alimentación", titulo: "Comprobación Corporal", motor: "Monitorización repetitiva y obsesiva de partes del cuerpo para detectar cambios.", variable: "Imagen Corporal", superficie: ["Anorexia Nerviosa", "Bulimia Nerviosa", "Trastorno de Dismorfia Corporal"], herramientas: [{t:"Terapia Cognitivo-Conductual Mejorada (TCC-E)", g:"A", l:"Exposición."}] },
  { id: '63', categoria: "Imagen Corporal y Alimentación", titulo: "Evitación Corporal", motor: "Conducta de evitación de estímulos que exponen la figura física.", variable: "Aceptación", superficie: ["Anorexia Nerviosa", "Bulimia Nerviosa", "Trastorno de Dismorfia Corporal"], herramientas: [{t:"Terapia Cognitivo-Conductual Mejorada (TCC-E)", g:"A", l:"Exposición."}] },
  { id: '64', categoria: "Imagen Corporal y Alimentación", titulo: "Restricción Rígida", motor: "Aplicación de reglas alimentarias inflexibles que precipitan el fallo del control.", variable: "Flexibilidad", superficie: ["Anorexia Nerviosa", "Bulimia Nerviosa"], herramientas: [{t:"Terapia Cognitivo-Conductual Mejorada (TCC-E)", g:"A", l:"Regularidad."}] },
  { id: '65', categoria: "Identidad y Self", titulo: "Autoinvalidación", motor: "Tendencia a invalidar las propias respuestas emocionales, pensamientos y conductas.", variable: "Autovalidación", superficie: ["Límite (Borderline)", "Depresión Mayor"], herramientas: [{t:"DBT", g:"A", l:"Validación."}] },
  { id: '66', categoria: "Conducta y Evitación", titulo: "Pasividad Activa", motor: "Tendencia a abordar problemas pasivamente pero con alta agitación emocional.", variable: "Resolución", superficie: ["Límite (Borderline)", "Depresión Mayor"], herramientas: [{t:"DBT", g:"A", l:"Solución Problemas."}] },
  { id: '67', categoria: "Identidad y Self", titulo: "Competencia Aparente", motor: "Capacidad de parecer funcional enmascarando déficits severos de regulación.", variable: "Congruencia", superficie: ["Límite (Borderline)", "Fobia Social"], herramientas: [{t:"DBT", g:"A", l:"Comunicación."}] },
  { id: '68', categoria: "Metacognición y Atención", titulo: "Metacreencias Positivas", motor: "Creencia de que preocuparse ayuda a resolver problemas o estar preparado.", variable: "Utilidad Percibida", superficie: ["Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Ansiedad por Enfermedad"], herramientas: [{t:"Terapia Metacognitiva", g:"B", l:"Desafío."}] },
  { id: '69', categoria: "Metacognición y Atención", titulo: "Orientación Negativa", motor: "Tendencia a percibir problemas como amenazas y dudar de la capacidad propia.", variable: "Autoeficacia", superficie: ["Trastorno de Ansiedad Generalizada (TAG)", "Depresión Mayor"], herramientas: [{t:"TCC Beck", g:"A", l:"Entrenamiento."}] },
  { id: '70', categoria: "Metacognición y Atención", titulo: "Evitación Cognitiva", motor: "Uso de distracción o supresión para evitar pensamientos ansiógenos.", variable: "Procesamiento", superficie: ["Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Estrés Postraumático (TEPT)"], herramientas: [{t:"TCC Beck", g:"A", l:"Exposición."}] },
  { id: '71', categoria: "Cognición y Procesamiento", titulo: "Personalización", motor: "Tendencia a atribuirse la responsabilidad de eventos externos sin base objetiva.", variable: "Descentramiento", superficie: ["Depresión Mayor", "Fobia Social"], herramientas: [{t:"TCC Beck", g:"A", l:"Reatribución."}] },
  { id: '72', categoria: "Cognición y Procesamiento", titulo: "Inferencia Arbitraria", motor: "Llegar a una conclusión sin evidencia que la apoye o con evidencia contraria.", variable: "Evidencia", superficie: ["Depresión Mayor", "Trastorno Obsesivo-Compulsivo (TOC)"], herramientas: [{t:"TCC Beck", g:"A", l:"Pruebas."}] },
  { id: '73', categoria: "Cognición y Procesamiento", titulo: "Etiquetado", motor: "Uso de etiquetas globales y peyorativas para describirse a uno mismo.", variable: "Complejidad", superficie: ["Depresión Mayor", "Bulimia Nerviosa"], herramientas: [{t:"TCC Beck", g:"A", l:"Definiciones."}] },
  { id: '74', categoria: "Cognición y Procesamiento", titulo: "Visión en Túnel", motor: "Tendencia a ver solo un aspecto negativo ignorando el contexto.", variable: "Perspectiva", superficie: ["Depresión Mayor", "Trastorno de Estrés Postraumático (TEPT)"], herramientas: [{t:"TCC Beck", g:"A", l:"Broadening."}] },
  { id: '75', categoria: "Cognición y Procesamiento", titulo: "Catastrofización", motor: "Anticipación del peor resultado posible independientemente de su probabilidad.", variable: "Descatastrofización", superficie: ["Trastorno de Pánico", "Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Ansiedad por Enfermedad"], herramientas: [{t:"TCC Beck", g:"A", l:"Realismo."}] },
  { id: '76', categoria: "Conducta y Evitación", titulo: "Evitación Interoceptiva", motor: "Evitación de sensaciones físicas corporales asociadas a la ansiedad.", variable: "Habituación", superficie: ["Trastorno de Pánico", "Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Síntomas Somáticos"], herramientas: [{t:"Exposición Interoceptiva", g:"A", l:"Exposición."}] },
  { id: '77', categoria: "Conducta y Evitación", titulo: "Reaseguramiento Compulsivo", motor: "Búsqueda repetitiva de confirmación para reducir la incertidumbre.", variable: "Tolerancia", superficie: ["Trastorno Obsesivo-Compulsivo (TOC)", "Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Ansiedad por Enfermedad"], herramientas: [{t:"EPR", g:"A", l:"Prevención."}] },
  { id: '78', categoria: "Metacognición y Atención", titulo: "Sesgo Atencional", motor: "Propensión a detectar selectivamente estímulos amenazantes.", variable: "Atención Neutra", superficie: ["Fobia Social", "Trastorno de Estrés Postraumático (TEPT)"], herramientas: [{t:"Terapia Metacognitiva", g:"B", l:"Entrenamiento."}] },
  { id: '79', categoria: "Relaciones Interpersonales", titulo: "Sensibilidad Refuerzo", motor: "Dependencia funcional de la atención o aprobación externa.", variable: "Autonomía", superficie: ["Límite (Borderline)", "Trastornos por Consumo de Sustancias", "Histriónico"], herramientas: [{t:"Manejo de Contingencias", g:"A", l:"Refuerzo Alternativo."}] },
  { id: '80', categoria: "Cognición y Procesamiento", titulo: "Minimización", motor: "Proceso de reducir la importancia de eventos positivos o logros.", variable: "Reconocimiento", superficie: ["Depresión Mayor"], herramientas: [{t:"TCC Beck", g:"A", l:"Registro."}] },
  { id: '81', categoria: "Esquemas y Creencias", titulo: "Vergüenza Tóxica", motor: "Creencia nuclear de ser fundamentalmente defectuoso e indigno de amor.", variable: "Autovalía", superficie: ["Límite (Borderline)", "Depresión Mayor", "Trastorno de Estrés Postraumático (TEPT)", "Evitativo"], herramientas: [{t:"CFT", g:"B", l:"Compasión."}, {t:"Terapia de Esquemas", g:"B", l:"Reparentalización."}] },
  { id: '82', categoria: "Regulación Emocional", titulo: "Miedo a la Compasión", motor: "Respuesta de amenaza ante la calidez o amabilidad dirigida hacia uno mismo.", variable: "Sistema de Calma", superficie: ["Límite (Borderline)", "Depresión Mayor", "Trastorno de Estrés Postraumático (TEPT)"], herramientas: [{t:"CFT", g:"B", l:"Entrenamiento."}, {t:"DBT", g:"A", l:"Autocalmado."}] },
  { id: '83', categoria: "Relaciones Interpersonales", titulo: "Sobrecontrol (Overcontrol)", motor: "Inhibición excesiva de deseos y espontaneidad para evitar riesgos.", variable: "Señalización Social", superficie: ["Anorexia Nerviosa", "Depresión Mayor", "Obsesivo-Compulsivo (Personalidad)"], herramientas: [{t:"RO-DBT", g:"B", l:"Apertura Radical."}] },
  { id: '84', categoria: "Relaciones Interpersonales", titulo: "Déficit de Juego", motor: "Incapacidad para participar en conductas no productivas o lúdicas.", variable: "Activación Conductual", superficie: ["Depresión Mayor", "Anorexia Nerviosa", "Obsesivo-Compulsivo (Personalidad)"], herramientas: [{t:"RO-DBT", g:"B", l:"Desinhibición."}, {t:"Activación Conductual", g:"A", l:"Disfrute."}] },
  { id: '85', categoria: "Conducta y Evitación", titulo: "Acomodación Familiar", motor: "Participación del entorno en rituales o evitación que mantiene el síntoma.", variable: "Mantenimiento Sistémico", superficie: ["Trastorno Obsesivo-Compulsivo (TOC)", "Trastorno de Ansiedad Generalizada (TAG)"], herramientas: [{t:"TCC Beck", g:"A", l:"Apoyo Parental."}] },
  { id: '86', categoria: "Esquemas y Creencias", titulo: "Criticismo Percibido", motor: "Interpretación de comentarios neutrales como ataques personales.", variable: "Sensibilidad Interpersonal", superficie: ["Psicosis", "Depresión Mayor", "Límite (Borderline)", "Fobia Social"], herramientas: [{t:"TCC para la Psicosis", g:"A", l:"Reatribución."}] },
  { id: '87', categoria: "Esquemas y Creencias", titulo: "Indefensión Aprendida", motor: "Creencia de que ninguna acción voluntaria cambiará el resultado aversivo.", variable: "Expectativa de Control", superficie: ["Depresión Mayor", "Trastorno de Estrés Postraumático (TEPT)", "Distimia (Depresión Persistente)"], herramientas: [{t:"Activación Conductual", g:"A", l:"Control."}] },
  { id: '88', categoria: "Metacognición y Atención", titulo: "Disociación Estructural", motor: "Fragmentación de la personalidad para compartimentar el trauma.", variable: "Integración", superficie: ["Trastorno de Estrés Postraumático (TEPT)", "Límite (Borderline)", "Trastornos Disociativos"], herramientas: [{t:"EMDR", g:"A", l:"Síntesis."}, {t:"Terapia de Esquemas", g:"B", l:"Trabajo con partes."}] },
  { id: '89', categoria: "Esquemas y Creencias", titulo: "Trauma de Traición", motor: "Daño causado por figuras de confianza o dependencia.", variable: "Confianza Epistémica", superficie: ["Límite (Borderline)", "Trastorno de Estrés Postraumático (TEPT)"], herramientas: [{t:"Terapia de Esquemas", g:"B", l:"Relación Terapéutica."}] },
  { id: '90', categoria: "Regulación Emocional", titulo: "Duelo Complicado", motor: "Rumiación y evitación centrada en la pérdida que impide la adaptación.", variable: "Procesamiento Emocional", superficie: ["Depresión Mayor", "Duelo Complicado / Persistente"], herramientas: [{t:"TCC Beck", g:"A", l:"Exposición."}] },
  { id: '91', categoria: "Relaciones Interpersonales", titulo: "Disputa de Rol", motor: "Conflicto interpersonal por expectativas no recíprocas sobre la relación.", variable: "Comunicación", superficie: ["Depresión Mayor", "Trastornos de Adaptación"], herramientas: [{t:"Terapia Interpersonal (IPT)", g:"A", l:"Negociación."}] },
  { id: '92', categoria: "Relaciones Interpersonales", titulo: "Déficit Transición de Rol", motor: "Dificultad para adaptarse a cambios vitales y nuevos estatus.", variable: "Adaptación", superficie: ["Depresión Mayor", "Trastorno de Ansiedad Generalizada (TAG)", "Trastornos de Adaptación"], herramientas: [{t:"Terapia Interpersonal (IPT)", g:"A", l:"Duelo del rol."}] },
  { id: '93', categoria: "Relaciones Interpersonales", titulo: "Déficit Interpersonal", motor: "Carencia de habilidades para iniciar o mantener vínculos (Soledad).", variable: "Habilidades Sociales", superficie: ["Depresión Mayor", "Fobia Social", "Esquizoide", "Esquizotípico"], herramientas: [{t:"Terapia Interpersonal (IPT)", g:"A", l:"Análisis."}] },
  { id: '94', categoria: "Regulación Emocional", titulo: "Supresión Emocional", motor: "Inhibición consciente de la expresión emocional que aumenta la activación.", variable: "Expresión", superficie: ["Trastorno de Ansiedad Generalizada (TAG)", "Trastorno de Pánico", "Agorafobia"], herramientas: [{t:"ACT", g:"A", l:"Aceptación."}] },
  { id: '95', categoria: "Regulación Emocional", titulo: "Amortiguación (Dampening)", motor: "Reducción cognitiva del afecto positivo ante eventos alegres.", variable: "Afecto Positivo", superficie: ["Depresión Mayor", "Fobia Social"], herramientas: [{t:"Activación Conductual", g:"A", l:"Saboreo."}] },
  { id: '96', categoria: "Relaciones Interpersonales", titulo: "Inseguridad Social", motor: "Percepción de estatus inferior y comportamiento de sumisión involuntaria.", variable: "Poder Social", superficie: ["Depresión Mayor", "Fobia Social", "Evitativo"], herramientas: [{t:"CFT", g:"B", l:"Empoderamiento."}] },
  { id: '97', categoria: "Conducta y Evitación", titulo: "Conductas de Seguridad", motor: "Acciones sutiles para prevenir amenazas que impiden la desconfirmación.", variable: "Exposición", superficie: ["Fobia Social", "Trastorno de Pánico", "Agorafobia"], herramientas: [{t:"TCC Beck", g:"A", l:"Eliminación."}] },
  { id: '98', categoria: "Relaciones Interpersonales", titulo: "Intolerancia a la Soledad", motor: "Incapacidad de estar solo sin experimentar angustia severa.", variable: "Autonomía Emocional", superficie: ["Límite (Borderline)", "Trastornos por Consumo de Sustancias", "Dependiente", "Trastorno de Ansiedad por Separación"], herramientas: [{t:"DBT", g:"A", l:"Tolerancia."}] },
  { id: '99', categoria: "Metacognición y Atención", titulo: "Sesgo de Memoria", motor: "Recuperación preferente de recuerdos negativos o traumáticos.", variable: "Sesgo Mnésico", superficie: ["Depresión Mayor", "Trastorno de Estrés Postraumático (TEPT)"], herramientas: [{t:"EMDR", g:"A", l:"Rescripting."}] },
  { id: '100', categoria: "Identidad y Self", titulo: "Falta de Sentido Vital", motor: "Ausencia de fuentes de significado o propósito trascendente.", variable: "Propósito", superficie: ["Depresión Mayor"], herramientas: [{t:"ACT", g:"A", l:"Valores."}] },
  { id: '101', categoria: "Conducta y Evitación", titulo: "Condicionamiento Aversivo", motor: "Asociación directa entre estímulo neutro y respuesta de miedo.", variable: "Extinción", superficie: ["Fobia Específica", "Agorafobia"], herramientas: [{t:"Desensibilización Sistemática", g:"A", l:"Contracondicionamiento."}] },
  { id: '102', categoria: "Imagen Corporal y Alimentación", titulo: "Foco en Defectos", motor: "Atención selectiva y magnificada hacia imperfecciones físicas percibidas.", variable: "Imagen Corporal Global", superficie: ["Trastorno de Dismorfia Corporal"], herramientas: [{t:"TCC Beck", g:"B", l:"Reestructuración."}, {t:"EPR", g:"B", l:"Espejo."}] },
  { id: '103', categoria: "Conducta y Evitación", titulo: "Apego a Objetos", motor: "Creencias erróneas sobre el valor, seguridad o responsabilidad de los objetos.", variable: "Desapego", superficie: ["Trastorno de Acumulación"], herramientas: [{t:"TCC Beck", g:"A", l:"Reestructuración."}, {t:"EPR", g:"A", l:"Descarte."}] },
  { id: '104', categoria: "Regulación Emocional", titulo: "Impulso Motor Premonitorio", motor: "Sensación física incómoda que precede y urge a la conducta repetitiva.", variable: "Regulación Sensorial", superficie: ["Tricotilomanía / Excoriación"], herramientas: [{t:"Entrenamiento en Reversión de Hábitos", g:"A", l:"Respuesta Competitiva."}] },
  { id: '105', categoria: "Esquemas y Creencias", titulo: "Creencias Irracionales", motor: "Exigencias absolutistas y dogmáticas sobre uno mismo y el mundo.", variable: "Flexibilidad Cognitiva", superficie: ["Trastorno de Desregulación Disruptiva", "Trastorno Obsesivo-Compulsivo (Personalidad)"], herramientas: [{t:"TREC", g:"B", l:"Debate."}] },
  { id: '106', categoria: "Cognición y Procesamiento", titulo: "Puntos de Atasco", motor: "Creencias postraumáticas rígidas que impiden el procesamiento natural del trauma.", variable: "Acomodación", superficie: ["Trastorno de Estrés Postraumático (TEPT)", "Trastorno de Estrés Agudo"], herramientas: [{t:"Terapia Cognitiva de Procesamiento", g:"A", l:"Rescripting."}] },
  { id: '107', categoria: "Conducta y Evitación", titulo: "Déficit Ejecutivo", motor: "Fallo en la inhibición, planificación y memoria de trabajo.", variable: "Función Ejecutiva", superficie: ["TDAH en Adultos"], herramientas: [{t:"Entrenamiento en Autoinstrucciones", g:"B", l:"Autocontrol."}, {t:"Rehabilitación Cognitiva", g:"B", l:"Entrenamiento."}] },
  { id: '108', categoria: "Metacognición y Atención", titulo: "Amplificación Somática", motor: "Interpretación catastrófica de sensaciones corporales benignas.", variable: "Normalización", superficie: ["Trastorno de Síntomas Somáticos", "Trastorno de Conversión", "Trastorno de Ansiedad por Enfermedad"], herramientas: [{t:"TCC para Somatización", g:"A", l:"Reatribución."}, {t:"Técnicas de Biofeedback", g:"B", l:"Control Fisiológico."}] },
  { id: '109', categoria: "Regulación Emocional", titulo: "Reactividad Autonómica", motor: "Respuesta fisiológica desproporcionada ante estresores menores.", variable: "Regulación Fisiológica", superficie: ["Trastorno de Pánico", "Trastorno de Ansiedad Generalizada (TAG)"], herramientas: [{t:"Técnicas de Biofeedback", g:"B", l:"Coherencia."}, {t:"Entrenamiento en Inoculación de Estrés", g:"B", l:"Afrontamiento."}] },
  { id: '110', categoria: "Regulación Emocional", titulo: "Urgencia Negativa", motor: "Tendencia a actuar impulsivamente bajo emociones negativas intensas.", variable: "Control de Impulsos", superficie: ["Trastorno por Atracón", "Bulimia Nerviosa", "Trastornos por Consumo de Sustancias"], herramientas: [{t:"Programa de Prevención de Recaídas", g:"A", l:"Identificación."}, {t:"DBT", g:"A", l:"STOP."}] },
  { id: '111', categoria: "Conducta y Evitación", titulo: "Condicionamiento de Pistas", motor: "Deseo intenso (craving) activado por estímulos ambientales asociados.", variable: "Extinción", superficie: ["Trastornos por Consumo de Sustancias", "Juego Patológico"], herramientas: [{t:"Terapia de Exposición a Pistas", g:"B", l:"Exposición."}] },
  { id: '112', categoria: "Regulación Emocional", titulo: "Asuntos Inconclusos", motor: "Persistencia de emociones no procesadas hacia figuras significativas.", variable: "Cierre Emocional", superficie: ["Duelo Complicado / Persistente", "Depresión Mayor"], herramientas: [{t:"Silla Vacía", g:"C", l:"Expresión."}] },
  { id: '113', categoria: "Relaciones Interpersonales", titulo: "Conductas Clínicamente Relevantes", motor: "Patrones disfuncionales que se replican en la relación terapéutica.", variable: "Relación Terapéutica", superficie: ["Límite (Borderline)", "Histriónico", "Narcisista"], herramientas: [{t:"FAP", g:"C", l:"Refuerzo Natural."}] },
  { id: '114', categoria: "Metacognición y Atención", titulo: "Reactividad Cognitiva", motor: "Activación fácil de patrones depresivos ante estados de ánimo bajos.", variable: "Descentramiento", superficie: ["Depresión Mayor"], herramientas: [{t:"MBCT", g:"A", l:"Atención Plena."}] },
  { id: '115', categoria: "Relaciones Interpersonales", titulo: "Patrón Coercitivo", motor: "Ciclo de interacciones negativas que escalan la conducta disruptiva.", variable: "Manejo Conductual", superficie: ["Trastorno de Desregulación Disruptiva", "Antisocial"], herramientas: [{t:"Terapia de Interacción Padres-Hijos", g:"A", l:"Extinción."}, {t:"Manejo de Contingencias", g:"A", l:"Refuerzo."}] },
  { id: '116', categoria: "Conducta y Evitación", titulo: "Control Externo", motor: "Necesidad de regulación externa temporal para restaurar salud.", variable: "Nutrición", superficie: ["Anorexia Nerviosa"], herramientas: [{t:"Terapia Familiar Modelo Maudsley", g:"A", l:"Control Parental."}] },
  { id: '117', categoria: "Conducta y Evitación", titulo: "Evitación del Dolor", motor: "Restricción de actividad por miedo al dolor o daño físico.", variable: "Funcionalidad", superficie: ["Trastorno de Síntomas Somáticos"], herramientas: [{t:"ACT para Dolor Crónico", g:"A", l:"Aceptación."}] },
  { id: '118', categoria: "Relaciones Interpersonales", titulo: "Déficit Resolución Social", motor: "Incapacidad para negociar conflictos interpersonales eficazmente.", variable: "Eficacia Social", superficie: ["Límite (Borderline)", "Antisocial"], herramientas: [{t:"Terapia de Resolución de Problemas", g:"A", l:"Alternativas."}] },
  { id: '119', categoria: "Regulación Emocional", titulo: "Afecto Negativo General", motor: "Tendencia temperamental a experimentar emociones aversivas.", variable: "Regulación Transdiagnóstica", superficie: ["Trastorno de Ansiedad Generalizada (TAG)", "Depresión Mayor", "Fobia Social", "Trastorno de Pánico"], herramientas: [{t:"Protocolo Unificado (UP) de Barlow", g:"A", l:"Conciencia Emocional."}] }
];
