export interface Tool {
  t: string; // Title of treatment/tool
  g: string; // Grade (A/B)
  l: string; // Logic/Mechanism
}

export interface Process {
  id: string;
  titulo: string;
  categoria: string; // New field for grouping
  motor: string;
  variable: string;
  superficie: string[]; // Associated disorders
  herramientas: Tool[];
}

export interface DisorderInfo {
  desc: string;
  pbe: string;
  category: string; // Added field for grouping
}

export interface TreatmentInfo {
  desc: string;
  category: string;
}

export type DisorderMap = Record<string, DisorderInfo>;
export type TreatmentMap = Record<string, TreatmentInfo>; // Changed from string to TreatmentInfo

export type SelectionType = 'process' | 'disorder' | 'treatment' | null;

export interface AppSelection {
  type: SelectionType;
  value: string | null;
}