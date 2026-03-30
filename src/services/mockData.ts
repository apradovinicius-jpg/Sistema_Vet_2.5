import { storage } from './storage';

export const seedMockData = () => {
  const clients = storage.clients.getAll();
  if (clients.length > 0) return;

  const today = new Date().toISOString().split('T')[0];
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
  const threeAgo = new Date(Date.now() - 3 * 86400000).toISOString();

  const mockClients = [
    {
      id: 'c1', name: 'Ana Oliveira', cpf: '123.456.789-00', rg: '12.345.678-9',
      phone: '(11) 98765-4321', email: 'ana.oliveira@email.com', cep: '01310-100',
      address: 'Rua Augusta', number: '1200', neighborhood: 'Jardins',
      city: 'São Paulo', state: 'SP', notes: '', createdAt: new Date().toISOString(),
    },
    {
      id: 'c2', name: 'Carlos Souza', cpf: '987.654.321-11', rg: '98.765.432-1',
      phone: '(11) 91234-5678', email: 'carlos.souza@email.com', cep: '05422-010',
      address: 'Rua dos Pinheiros', number: '850', neighborhood: 'Pinheiros',
      city: 'São Paulo', state: 'SP', notes: '', createdAt: new Date().toISOString(),
    },
    {
      id: 'c3', name: 'Mariana Costa', cpf: '456.789.123-00', rg: '45.678.912-3',
      phone: '(11) 95555-9876', email: 'mariana@email.com', cep: '04543-011',
      address: 'Av. Faria Lima', number: '3000', neighborhood: 'Itaim Bibi',
      city: 'São Paulo', state: 'SP', notes: 'Preferência por atendimento pela manhã', createdAt: new Date().toISOString(),
    }
  ];

  const mockAnimals = [
    {
      id: 'a1', name: 'Rex', species: 'Canina', breed: 'Golden Retriever',
      birthDate: '2020-05-15', gender: 'Macho', color: 'Dourado', weight: '32',
      ownerId: 'c1', microchip: '985112000345678', healthHistory: 'Alergia a frango',
      isNeutered: true, diet: 'Ração premium', createdAt: new Date().toISOString(),
    },
    {
      id: 'a2', name: 'Luna', species: 'Felina', breed: 'Siamês',
      birthDate: '2021-02-10', gender: 'Fêmea', color: 'Seal Point', weight: '4.5',
      ownerId: 'c2', microchip: '', healthHistory: '',
      isNeutered: true, diet: 'Ração úmida premium', createdAt: new Date().toISOString(),
    },
    {
      id: 'a3', name: 'Thor', species: 'Canina', breed: 'Labrador',
      birthDate: '2022-08-20', gender: 'Macho', color: 'Chocolate', weight: '28',
      ownerId: 'c1', microchip: '', healthHistory: 'Displasia coxofemoral leve',
      isNeutered: false, diet: 'Alimentação natural', createdAt: new Date().toISOString(),
    },
    {
      id: 'a4', name: 'Mia', species: 'Felina', breed: 'Persa',
      birthDate: '2023-01-05', gender: 'Fêmea', color: 'Branco', weight: '3.8',
      ownerId: 'c3', microchip: '', healthHistory: '',
      isNeutered: true, diet: 'Ração premium', createdAt: new Date().toISOString(),
    }
  ];

  const mockRecords = [
    {
      id: 'mr1', animalId: 'a1', date: weekAgo, recordType: 'Consulta', status: 'Finalizado',
      weight: '32', temperature: '38.5', heartRate: '90', respiratoryRate: '22',
      mucosa: 'Róseas', hydration: 'Normal', tpc: '< 2s', ecc: '6', lymphNodes: 'Sem alterações',
      chiefComplaint: 'Coceira intensa e perda de pelo na região dorsal',
      anamnesis: 'Tutor relata prurido há 2 semanas com piora progressiva. Nega uso de produtos novos.',
      vaccinationStatus: 'V8 em dia (última dose: 01/2026)', dewormingStatus: 'Vermifugado há 3 meses',
      physicalExam: 'Áreas de alopecia na região dorsal e lombar. Eritema e escoriações por prurido. Presença de crostas.',
      suspectedDiagnosis: 'Dermatite alérgica - investigar DAPP e atopia',
      definitiveDiagnosis: '',
      treatment: 'Banho medicamentoso com clorexidina 2% 2x/semana. Prednisolona 1mg/kg SID por 5 dias.',
      followUp: 'Retorno em 15 dias para reavaliação',
      observations: '', veterinarian: 'Dr. Vinícius Prado',
    },
    {
      id: 'mr2', animalId: 'a2', date: threeAgo, recordType: 'Consulta', status: 'Em Andamento',
      weight: '4.3', temperature: '39.2', heartRate: '180', respiratoryRate: '30',
      mucosa: 'Levemente hipocoradas', hydration: 'Desidratação leve (5%)', tpc: '2s', ecc: '4', lymphNodes: 'Sem alterações',
      chiefComplaint: 'Vômitos frequentes e apatia há 2 dias',
      anamnesis: '3-4 episódios de vômito por dia. Sem apetite. Nega ingestão de corpo estranho.',
      vaccinationStatus: 'Em dia', dewormingStatus: 'Em dia',
      physicalExam: 'Abdômen sensível à palpação. Alças intestinais sem alterações palpáveis.',
      suspectedDiagnosis: 'Gastroenterite aguda',
      definitiveDiagnosis: '',
      treatment: 'Fluidoterapia SC. Ondansetrona 0.5mg/kg. Dieta branda por 3 dias.',
      followUp: 'Reavaliação em 48h',
      observations: '', veterinarian: 'Dr. Vinícius Prado',
    }
  ];

  const mockPrescriptions = [
    {
      id: 'rx1', recordId: 'mr1', type: 'Receita Simples',
      notes: 'Administrar medicação com alimento',
      createdAt: weekAgo,
      items: [
        { medication: 'Prednisolona', concentration: '20mg', dosage: '1 comprimido', route: 'Via Oral', frequency: 'SID (1x ao dia)', duration: '5 dias, depois BID por +5 dias', quantity: '15 comprimidos', instructions: '' },
        { medication: 'Ômega 3/6 Pet', concentration: '1000mg', dosage: '2 cápsulas', route: 'Via Oral', frequency: 'SID (1x ao dia)', duration: 'Uso contínuo', quantity: '60 cápsulas', instructions: '' },
        { medication: 'Shampoo Clorexidina 2%', concentration: '2%', dosage: 'Banho terapêutico', route: 'Tópico', frequency: '2x por semana', duration: '30 dias', quantity: '500ml', instructions: 'Deixar agir 10 minutos antes de enxaguar' },
      ],
    }
  ];

  const mockExams = [
    {
      id: 'ex1', recordId: 'mr1', category: 'Dermatológico', examName: 'Raspado cutâneo',
      clinicalIndication: 'Investigação de dermatofitose e demodiciose',
      status: 'Concluído', isUrgent: false, laboratory: 'LabVet SP',
      resultSummary: 'Negativo para ácaros e fungos dermatófitos', createdAt: weekAgo,
    },
    {
      id: 'ex2', recordId: 'mr1', category: 'Hematologia', examName: 'Hemograma completo + Bioquímico',
      clinicalIndication: 'Avaliação geral pré-tratamento com corticóide',
      status: 'Concluído', isUrgent: false, laboratory: 'LabVet SP',
      resultSummary: 'Hemograma sem alterações significativas. Bioquímico dentro dos valores de referência.', createdAt: weekAgo,
    },
    {
      id: 'ex3', recordId: 'mr2', category: 'Hematologia', examName: 'Hemograma + Bioquímico (ALT, Creatinina, Ureia)',
      clinicalIndication: 'Investigação de causas de vômito e apatia em felino',
      status: 'Em Análise', isUrgent: true, laboratory: 'LabVet SP',
      resultSummary: '', createdAt: threeAgo,
    }
  ];

  const mockReferrals = [
    {
      id: 'ref1', recordId: 'mr2', specialty: 'Ultrassonografia',
      referredTo: 'Dr. Roberto - Centro de Diagnóstico VetImagem',
      reason: 'Avaliação abdominal por ultrassom para investigar causas de vômito crônico',
      clinicalSummary: 'Felina, 4 anos, Siamês, vômitos frequentes há 2 dias, apatia, sensibilidade abdominal.',
      priority: 'Alta', status: 'Agendado',
      scheduledDate: new Date(Date.now() + 2 * 86400000).toISOString(),
      feedback: '', createdAt: threeAgo,
    }
  ];

  const mockAppointments = [
    {
      id: 'ap1', animalId: 'a1', clientId: 'c1',
      date: today, time: '09:00', type: 'Retorno', status: 'Agendado',
      notes: 'Retorno dermatite - reavaliação pós-tratamento',
    },
    {
      id: 'ap2', animalId: 'a2', clientId: 'c2',
      date: today, time: '10:30', type: 'Consulta', status: 'Confirmado',
      notes: 'Reavaliação gastroenterite - verificar exames',
    },
    {
      id: 'ap3', animalId: 'a4', clientId: 'c3',
      date: today, time: '14:00', type: 'Vacina', status: 'Agendado',
      notes: 'V5 - reforço anual',
    },
    {
      id: 'ap4', animalId: 'a3', clientId: 'c1',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '11:00', type: 'Consulta', status: 'Agendado',
      notes: 'Avaliação ortopédica - displasia',
    }
  ];

  const mockTransactions = [
    { id: 't1', type: 'Receita' as const, category: 'Consulta', description: 'Consulta Rex - Dermatite', amount: 280, date: weekAgo, status: 'Pago' as const },
    { id: 't2', type: 'Receita' as const, category: 'Exame', description: 'Hemograma + Bioquímico Rex', amount: 190, date: weekAgo, status: 'Pago' as const },
    { id: 't3', type: 'Receita' as const, category: 'Consulta', description: 'Consulta Luna - Gastroenterite', amount: 250, date: threeAgo, status: 'Pago' as const },
    { id: 't4', type: 'Despesa' as const, category: 'Insumos', description: 'Compra de Vacinas V5/V8', amount: 1200, date: new Date().toISOString(), status: 'Pago' as const },
    { id: 't5', type: 'Receita' as const, category: 'Vacina', description: 'Vacina V5 - Mia', amount: 180, date: new Date().toISOString(), status: 'Pendente' as const },
  ];

  const mockInventory = [
    { id: 'i1', name: 'Vacina V10', category: 'Vacina' as const, quantity: 5, minQuantity: 10, unit: 'Dose', expiryDate: '2026-12-31', price: 45 },
    { id: 'i2', name: 'Antipulgas Gatos', category: 'Medicamento' as const, quantity: 25, minQuantity: 5, unit: 'Unidade', expiryDate: '2027-06-30', price: 85 },
    { id: 'i3', name: 'Vacina V5 Felina', category: 'Vacina' as const, quantity: 8, minQuantity: 5, unit: 'Dose', expiryDate: '2026-10-15', price: 55 },
    { id: 'i4', name: 'Prednisolona 20mg', category: 'Medicamento' as const, quantity: 3, minQuantity: 10, unit: 'Caixa', expiryDate: '2027-03-01', price: 32 },
  ];

  mockClients.forEach(c => storage.clients.save(c as any));
  mockAnimals.forEach(a => storage.animals.save(a as any));
  mockRecords.forEach(r => storage.medicalRecords.save(r as any));
  mockPrescriptions.forEach(p => storage.prescriptions.save(p as any));
  mockExams.forEach(e => storage.examRequests.save(e as any));
  mockReferrals.forEach(r => storage.referrals.save(r as any));
  mockAppointments.forEach(ap => storage.appointments.save(ap as any));
  mockTransactions.forEach(t => storage.transactions.save(t as any));
  mockInventory.forEach(i => storage.inventory.save(i as any));
};
