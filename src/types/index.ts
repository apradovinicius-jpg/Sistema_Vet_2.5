export interface Client {
  id: string;
  name: string;
  cpf: string;
  rg: string;
  phone: string;
  email: string;
  cep: string;
  address: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  notes: string;
  createdAt: string;
}

export interface Animal {
  id: string;
  name: string;
  species: string;
  breed: string;
  birthDate: string;
  gender: string;
  color: string;
  weight: string;
  ownerId: string;
  microchip: string;
  healthHistory: string;
  isNeutered: boolean;
  diet: string;
  nextVaccinationDate?: string; // Added for vaccine tracking
  createdAt: string;
}

export interface MedicalRecord {
  id: string;
  animalId: string;
  date: string;
  recordType: 'Consulta' | 'Retorno' | 'Emergência' | 'Cirurgia' | 'Vacinação' | 'Exame';
  status: 'Em Andamento' | 'Finalizado' | 'Cancelado';
  weight: string;
  temperature: string;
  heartRate: string;
  respiratoryRate: string;
  mucosa: string;
  hydration: string;
  tpc: string;
  ecc: string;
  lymphNodes: string;
  anamnesis: string;
  chiefComplaint: string;
  vaccinationStatus: string;
  dewormingStatus: string;
  physicalExam: string;
  suspectedDiagnosis: string;
  definitiveDiagnosis: string;
  treatment: string;
  followUp: string;
  observations: string;
  veterinarian: string;
}

export interface PrescriptionItem {
  medication: string;
  concentration: string;
  dosage: string;
  route: string;
  frequency: string;
  duration: string;
  quantity: string;
  instructions: string;
}

export interface Prescription {
  id: string;
  recordId: string;
  type: 'Receita Simples' | 'Receita Controlada' | 'Antimicrobiano';
  items: PrescriptionItem[];
  notes: string;
  createdAt: string;
}

export interface ExamRequest {
  id: string;
  recordId: string;
  category: string;
  examName: string;
  clinicalIndication: string;
  status: 'Solicitado' | 'Coletado' | 'Em Análise' | 'Concluído' | 'Cancelado';
  isUrgent: boolean;
  laboratory: string;
  resultSummary: string;
  createdAt: string;
}

export interface Referral {
  id: string;
  recordId: string;
  specialty: string;
  referredTo: string;
  reason: string;
  clinicalSummary: string;
  priority: 'Baixa' | 'Média' | 'Alta' | 'Urgente';
  status: 'Pendente' | 'Agendado' | 'Realizado' | 'Cancelado';
  scheduledDate: string;
  feedback: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  animalId: string;
  clientId: string;
  date: string;
  time: string;
  type: 'Consulta' | 'Vacina' | 'Cirurgia' | 'Retorno' | 'Exame';
  status: 'Agendado' | 'Confirmado' | 'Em Atendimento' | 'Finalizado' | 'Cancelado';
  notes: string;
}

export interface Transaction {
  id: string;
  type: 'Receita' | 'Despesa';
  category: string;
  description: string;
  amount: number;
  date: string;
  paymentMethod: string;
  status: 'Pago' | 'Pendente' | 'Confirmado';
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minQuantity: number;
  unit: string;
  price: number;
  lastUpdated: string;
}

export interface VetProfile {
  name: string;
  crmv: string;
  mapa: string;
  specialty: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  logoUrl?: string;
}
