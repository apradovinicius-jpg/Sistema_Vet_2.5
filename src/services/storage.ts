import { Client, Animal, Appointment, Transaction, InventoryItem, MedicalRecord, VetProfile, Prescription, ExamRequest, Referral } from '../types';

const STORAGE_KEYS = {
  CLIENTS: 'petvet_clients',
  ANIMALS: 'petvet_animals',
  APPOINTMENTS: 'petvet_appointments',
  TRANSACTIONS: 'petvet_transactions',
  INVENTORY: 'petvet_inventory',
  MEDICAL_RECORDS: 'petvet_medical_records',
  PRESCRIPTIONS: 'petvet_prescriptions',
  EXAM_REQUESTS: 'petvet_exam_requests',
  REFERRALS: 'petvet_referrals',
  VET_PROFILE: 'petvet_vet_profile',
};

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const get = <T>(key: string): T[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const save = <T>(key: string, data: T[]) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const storage = {
  clients: {
    getAll: () => get<Client>(STORAGE_KEYS.CLIENTS),
    getById: (id: string) => get<Client>(STORAGE_KEYS.CLIENTS).find(c => c.id === id),
    save: (client: Client) => {
      const clients = get<Client>(STORAGE_KEYS.CLIENTS);
      const index = clients.findIndex(c => c.id === client.id);
      if (index >= 0) clients[index] = client;
      else clients.push({ ...client, id: client.id || uid() });
      save(STORAGE_KEYS.CLIENTS, clients);
    },
    delete: (id: string) => {
      const clients = get<Client>(STORAGE_KEYS.CLIENTS).filter(c => c.id !== id);
      save(STORAGE_KEYS.CLIENTS, clients);
    }
  },
  animals: {
    getAll: () => get<Animal>(STORAGE_KEYS.ANIMALS),
    getById: (id: string) => get<Animal>(STORAGE_KEYS.ANIMALS).find(a => a.id === id),
    save: (animal: Animal) => {
      const animals = get<Animal>(STORAGE_KEYS.ANIMALS);
      const index = animals.findIndex(a => a.id === animal.id);
      if (index >= 0) animals[index] = animal;
      else animals.push({ ...animal, id: animal.id || uid() });
      save(STORAGE_KEYS.ANIMALS, animals);
    },
    getByOwner: (ownerId: string) => get<Animal>(STORAGE_KEYS.ANIMALS).filter(a => a.ownerId === ownerId),
    delete: (id: string) => {
      const animals = get<Animal>(STORAGE_KEYS.ANIMALS).filter(a => a.id !== id);
      save(STORAGE_KEYS.ANIMALS, animals);
    }
  },
  appointments: {
    getAll: () => get<Appointment>(STORAGE_KEYS.APPOINTMENTS),
    save: (appointment: Appointment) => {
      const appointments = get<Appointment>(STORAGE_KEYS.APPOINTMENTS);
      const index = appointments.findIndex(a => a.id === appointment.id);
      if (index >= 0) appointments[index] = appointment;
      else appointments.push({ ...appointment, id: appointment.id || uid() });
      save(STORAGE_KEYS.APPOINTMENTS, appointments);
    },
    updateStatus: (id: string, status: Appointment['status']) => {
      const appointments = get<Appointment>(STORAGE_KEYS.APPOINTMENTS);
      const index = appointments.findIndex(a => a.id === id);
      if (index >= 0) {
        appointments[index].status = status;
        save(STORAGE_KEYS.APPOINTMENTS, appointments);
      }
    },
    delete: (id: string) => {
      const appointments = get<Appointment>(STORAGE_KEYS.APPOINTMENTS).filter(a => a.id !== id);
      save(STORAGE_KEYS.APPOINTMENTS, appointments);
    }
  },
  medicalRecords: {
    getAll: () => get<MedicalRecord>(STORAGE_KEYS.MEDICAL_RECORDS),
    getById: (id: string) => get<MedicalRecord>(STORAGE_KEYS.MEDICAL_RECORDS).find(r => r.id === id),
    getByAnimal: (animalId: string) => get<MedicalRecord>(STORAGE_KEYS.MEDICAL_RECORDS)
      .filter(r => r.animalId === animalId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    save: (record: MedicalRecord) => {
      const records = get<MedicalRecord>(STORAGE_KEYS.MEDICAL_RECORDS);
      const index = records.findIndex(r => r.id === record.id);
      if (index >= 0) records[index] = record;
      else records.push({ ...record, id: record.id || uid() });
      save(STORAGE_KEYS.MEDICAL_RECORDS, records);
    },
    updateStatus: (id: string, status: MedicalRecord['status']) => {
      const records = get<MedicalRecord>(STORAGE_KEYS.MEDICAL_RECORDS);
      const index = records.findIndex(r => r.id === id);
      if (index >= 0) {
        records[index].status = status;
        save(STORAGE_KEYS.MEDICAL_RECORDS, records);
      }
    },
    delete: (id: string) => {
      const records = get<MedicalRecord>(STORAGE_KEYS.MEDICAL_RECORDS).filter(r => r.id !== id);
      save(STORAGE_KEYS.MEDICAL_RECORDS, records);
    }
  },
  prescriptions: {
    getAll: () => get<Prescription>(STORAGE_KEYS.PRESCRIPTIONS),
    getByRecord: (recordId: string) => get<Prescription>(STORAGE_KEYS.PRESCRIPTIONS)
      .filter(p => p.recordId === recordId),
    save: (prescription: Prescription) => {
      const prescriptions = get<Prescription>(STORAGE_KEYS.PRESCRIPTIONS);
      const index = prescriptions.findIndex(p => p.id === prescription.id);
      if (index >= 0) prescriptions[index] = prescription;
      else prescriptions.push({ ...prescription, id: prescription.id || uid(), createdAt: prescription.createdAt || new Date().toISOString() });
      save(STORAGE_KEYS.PRESCRIPTIONS, prescriptions);
    },
    delete: (id: string) => {
      save(STORAGE_KEYS.PRESCRIPTIONS, get<Prescription>(STORAGE_KEYS.PRESCRIPTIONS).filter(p => p.id !== id));
    }
  },
  examRequests: {
    getAll: () => get<ExamRequest>(STORAGE_KEYS.EXAM_REQUESTS),
    getByRecord: (recordId: string) => get<ExamRequest>(STORAGE_KEYS.EXAM_REQUESTS)
      .filter(e => e.recordId === recordId),
    getPending: () => get<ExamRequest>(STORAGE_KEYS.EXAM_REQUESTS)
      .filter(e => e.status !== 'Concluído' && e.status !== 'Cancelado'),
    save: (exam: ExamRequest) => {
      const exams = get<ExamRequest>(STORAGE_KEYS.EXAM_REQUESTS);
      const index = exams.findIndex(e => e.id === exam.id);
      if (index >= 0) exams[index] = exam;
      else exams.push({ ...exam, id: exam.id || uid(), createdAt: exam.createdAt || new Date().toISOString() });
      save(STORAGE_KEYS.EXAM_REQUESTS, exams);
    },
    updateStatus: (id: string, status: ExamRequest['status'], resultSummary?: string) => {
      const exams = get<ExamRequest>(STORAGE_KEYS.EXAM_REQUESTS);
      const index = exams.findIndex(e => e.id === id);
      if (index >= 0) {
        exams[index].status = status;
        if (resultSummary) exams[index].resultSummary = resultSummary;
        save(STORAGE_KEYS.EXAM_REQUESTS, exams);
      }
    },
    delete: (id: string) => {
      save(STORAGE_KEYS.EXAM_REQUESTS, get<ExamRequest>(STORAGE_KEYS.EXAM_REQUESTS).filter(e => e.id !== id));
    }
  },
  referrals: {
    getAll: () => get<Referral>(STORAGE_KEYS.REFERRALS),
    getByRecord: (recordId: string) => get<Referral>(STORAGE_KEYS.REFERRALS)
      .filter(r => r.recordId === recordId),
    save: (referral: Referral) => {
      const referrals = get<Referral>(STORAGE_KEYS.REFERRALS);
      const index = referrals.findIndex(r => r.id === referral.id);
      if (index >= 0) referrals[index] = referral;
      else referrals.push({ ...referral, id: referral.id || uid(), createdAt: referral.createdAt || new Date().toISOString() });
      save(STORAGE_KEYS.REFERRALS, referrals);
    },
    delete: (id: string) => {
      save(STORAGE_KEYS.REFERRALS, get<Referral>(STORAGE_KEYS.REFERRALS).filter(r => r.id !== id));
    }
  },
  transactions: {
    getAll: () => get<Transaction>(STORAGE_KEYS.TRANSACTIONS),
    save: (transaction: Transaction) => {
      const transactions = get<Transaction>(STORAGE_KEYS.TRANSACTIONS);
      const index = transactions.findIndex(t => t.id === transaction.id);
      if (index >= 0) transactions[index] = transaction;
      else transactions.push({ ...transaction, id: transaction.id || uid() });
      save(STORAGE_KEYS.TRANSACTIONS, transactions);
    },
    delete: (id: string) => {
      save(STORAGE_KEYS.TRANSACTIONS, get<Transaction>(STORAGE_KEYS.TRANSACTIONS).filter(t => t.id !== id));
    }
  },
  inventory: {
    getAll: () => get<InventoryItem>(STORAGE_KEYS.INVENTORY),
    save: (item: InventoryItem) => {
      const items = get<InventoryItem>(STORAGE_KEYS.INVENTORY);
      const index = items.findIndex(i => i.id === item.id);
      if (index >= 0) items[index] = item;
      else items.push({ ...item, id: item.id || uid() });
      save(STORAGE_KEYS.INVENTORY, items);
    },
    delete: (id: string) => {
      save(STORAGE_KEYS.INVENTORY, get<InventoryItem>(STORAGE_KEYS.INVENTORY).filter(i => i.id !== id));
    }
  },
  vetProfile: {
    get: (): VetProfile | null => {
      const data = localStorage.getItem(STORAGE_KEYS.VET_PROFILE);
      return data ? JSON.parse(data) : null;
    },
    save: (profile: VetProfile) => {
      localStorage.setItem(STORAGE_KEYS.VET_PROFILE, JSON.stringify(profile));
    }
  }
};
