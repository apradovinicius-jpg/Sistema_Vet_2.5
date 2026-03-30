import React, { useState, useEffect } from 'react';
import { DocumentTemplate, Field, TextArea, Checkbox } from './DocumentTemplates';
import { storage } from '../services/storage';
import { Animal, Client, MedicalRecord, Prescription, PrescriptionItem, ExamRequest, Referral } from '../types';
import { ClipboardList, Plus, Save, CheckCircle2, FileText, Stethoscope, Send, ArrowLeft, Trash2, AlertTriangle } from 'lucide-react';

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const EXAM_CATEGORIES = ['Hematologia', 'Bioquímicos', 'Imagem', 'Urinálise', 'Coproparasitológico', 'Citologia', 'Histopatológico', 'Cultura', 'Hormonal', 'Cardiológico', 'Oftalmológico', 'Dermatológico', 'Outro'];
const MED_ROUTES = ['Via Oral', 'Tópico', 'Subcutâneo', 'Intramuscular', 'Intravenoso', 'Oftálmico', 'Otológico', 'Inalatório', 'Outro'];
const RECORD_TYPES = ['Consulta', 'Retorno', 'Emergência', 'Cirurgia', 'Vacinação', 'Exame'];
const PRIORITIES = ['Baixa', 'Média', 'Alta', 'Urgente'];

export const ProntuarioClinico = () => {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [view, setView] = useState<'list' | 'form' | 'detail'>('list');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [formData, setFormData] = useState<Partial<MedicalRecord>>({});

  useEffect(() => {
    reload();
  }, []);

  const reload = () => {
    setAnimals(storage.animals.getAll());
    setClients(storage.clients.getAll());
    setRecords(storage.medicalRecords.getAll().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const getAnimal = (id: string) => animals.find(a => a.id === id);
  const getClient = (animalId: string) => {
    const animal = getAnimal(animalId);
    return animal ? clients.find(c => c.id === animal.ownerId) : null;
  };

  const handleNew = () => {
    setFormData({
      recordType: 'Consulta',
      status: 'Em Andamento',
      date: new Date().toISOString().slice(0, 16),
      veterinarian: storage.vetProfile.get()?.name || 'Dr. Vinícius Prado',
    });
    setView('form');
  };

  const handleEdit = (record: MedicalRecord) => {
    setFormData({ ...record });
    setView('form');
  };

  const handleSave = () => {
    if (!formData.animalId) return alert('Selecione um paciente');
    if (!formData.date) return alert('Informe a data do atendimento');

    const record: MedicalRecord = {
      id: formData.id || uid(),
      animalId: formData.animalId || '',
      date: formData.date || new Date().toISOString(),
      recordType: (formData.recordType as any) || 'Consulta',
      status: (formData.status as any) || 'Em Andamento',
      weight: formData.weight || '',
      temperature: formData.temperature || '',
      heartRate: formData.heartRate || '',
      respiratoryRate: formData.respiratoryRate || '',
      mucosa: formData.mucosa || '',
      hydration: formData.hydration || '',
      tpc: formData.tpc || '',
      ecc: formData.ecc || '',
      lymphNodes: formData.lymphNodes || '',
      chiefComplaint: formData.chiefComplaint || '',
      anamnesis: formData.anamnesis || '',
      vaccinationStatus: formData.vaccinationStatus || '',
      dewormingStatus: formData.dewormingStatus || '',
      physicalExam: formData.physicalExam || '',
      suspectedDiagnosis: formData.suspectedDiagnosis || '',
      definitiveDiagnosis: formData.definitiveDiagnosis || '',
      treatment: formData.treatment || '',
      followUp: formData.followUp || '',
      observations: formData.observations || '',
      veterinarian: formData.veterinarian || '',
    };

    storage.medicalRecords.save(record);
    reload();
    setSelectedRecord(record);
    setView('detail');
  };

  const handleFinalize = (id: string) => {
    storage.medicalRecords.updateStatus(id, 'Finalizado');
    reload();
    const updated = storage.medicalRecords.getById(id);
    if (updated) setSelectedRecord(updated);
  };

  const handleViewDetail = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setView('detail');
  };

  if (view === 'form') {
    return (
      <RecordForm
        formData={formData}
        setFormData={setFormData}
        animals={animals}
        clients={clients}
        onSave={handleSave}
        onCancel={() => { setView('list'); setFormData({}); }}
        isEdit={!!formData.id}
      />
    );
  }

  if (view === 'detail' && selectedRecord) {
    return (
      <RecordDetail
        record={selectedRecord}
        animal={getAnimal(selectedRecord.animalId)}
        client={getClient(selectedRecord.animalId)}
        onBack={() => { setView('list'); reload(); }}
        onEdit={() => handleEdit(selectedRecord)}
        onFinalize={() => handleFinalize(selectedRecord.id)}
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between bg-white p-6 rounded-2xl border border-salvia/10 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-petroleo uppercase tracking-tight">Prontuários Clínicos</h2>
          <p className="text-xs text-salvia font-bold uppercase tracking-widest">Histórico de Atendimentos</p>
        </div>
        <button onClick={handleNew} className="flex items-center gap-2 bg-petroleo text-white px-6 py-2 rounded-xl text-xs font-bold uppercase hover:bg-petroleo/90 transition-all shadow-lg shadow-petroleo/20">
          <Plus size={16} /> Novo Atendimento
        </button>
      </div>

      {records.length === 0 ? (
        <div className="bg-white p-20 rounded-3xl border border-dashed border-salvia/30 flex flex-col items-center justify-center text-center">
          <ClipboardList size={48} className="text-salvia/30 mb-4" />
          <h3 className="text-lg font-bold text-grafite uppercase">Nenhum prontuário registrado</h3>
          <p className="text-xs text-salvia max-w-xs mt-2">Crie um novo atendimento para começar a registrar o histórico dos pacientes.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map(record => {
            const animal = getAnimal(record.animalId);
            const client = getClient(record.animalId);
            return (
              <div key={record.id} onClick={() => handleViewDetail(record)}
                className="group bg-white p-5 rounded-2xl border border-salvia/10 shadow-sm hover:shadow-md hover:border-petroleo/20 transition-all cursor-pointer">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-3 h-3 rounded-full flex-shrink-0 ${record.status === 'Finalizado' ? 'bg-green-500' : 'bg-amber-500'}`} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-grafite uppercase text-sm">{animal?.name || '?'}</h4>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-petroleo/10 text-petroleo uppercase">{record.recordType}</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${record.status === 'Finalizado' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {record.status}
                        </span>
                      </div>
                      <p className="text-xs text-salvia truncate">{record.chiefComplaint || 'Sem queixa registrada'}</p>
                      <p className="text-[10px] text-grafite/40 mt-1">Tutor: {client?.name || '?'} · {new Date(record.date).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

function RecordForm({ formData, setFormData, animals, clients, onSave, onCancel, isEdit }: any) {
  const set = (key: string, value: any) => setFormData({ ...formData, [key]: value });
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onCancel} className="flex items-center gap-2 text-salvia hover:text-petroleo text-xs font-bold uppercase transition-colors">
          <ArrowLeft size={16} /> Voltar para Lista
        </button>
        <h3 className="text-lg font-black text-petroleo uppercase">{isEdit ? 'Editar' : 'Novo'} Atendimento</h3>
      </div>
      <div className="bg-white p-8 rounded-3xl border border-salvia/10 shadow-sm space-y-6">
        <h3 className="text-xs font-bold text-salvia uppercase border-b border-salvia/10 pb-2">Informações do Atendimento</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Paciente *</label>
            <select value={formData.animalId || ''} onChange={(e) => set('animalId', e.target.value)}
              className="w-full bg-offwhite border border-salvia/20 rounded-xl px-4 py-2 text-xs font-medium">
              <option value="">Selecione o paciente...</option>
              {animals.map((a: Animal) => <option key={a.id} value={a.id}>{a.name} ({a.species} · {a.breed})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Tipo</label>
              <select value={formData.recordType || 'Consulta'} onChange={(e) => set('recordType', e.target.value)}
                className="w-full bg-offwhite border border-salvia/20 rounded-xl px-4 py-2 text-xs font-medium">
                {RECORD_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <Field label="Data/Hora" type="datetime-local" value={formData.date?.slice(0, 16)} onChange={(e: any) => set('date', e.target.value)} />
          </div>
        </div>
        <Field label="Veterinário" value={formData.veterinarian} onChange={(e: any) => set('veterinarian', e.target.value)} />
      </div>
      <div className="bg-white p-8 rounded-3xl border border-salvia/10 shadow-sm space-y-4">
        <h3 className="text-xs font-bold text-salvia uppercase border-b border-salvia/10 pb-2">📋 Anamnese</h3>
        <TextArea label="Queixa Principal" value={formData.chiefComplaint} onChange={(e: any) => set('chiefComplaint', e.target.value)} rows={3} />
        <TextArea label="Anamnese Completa" value={formData.anamnesis} onChange={(e: any) => set('anamnesis', e.target.value)} rows={4} />
      </div>
      <div className="bg-white p-8 rounded-3xl border border-salvia/10 shadow-sm space-y-4">
        <h3 className="text-xs font-bold text-salvia uppercase border-b border-salvia/10 pb-2">🩺 Exame Físico</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Field label="Peso (kg)" value={formData.weight} onChange={(e: any) => set('weight', e.target.value)} />
          <Field label="Temp (°C)" value={formData.temperature} onChange={(e: any) => set('temperature', e.target.value)} />
          <Field label="FC (bpm)" value={formData.heartRate} onChange={(e: any) => set('heartRate', e.target.value)} />
          <Field label="FR (mrm)" value={formData.respiratoryRate} onChange={(e: any) => set('respiratoryRate', e.target.value)} />
        </div>
        <TextArea label="Observações do Exame Físico" value={formData.physicalExam} onChange={(e: any) => set('physicalExam', e.target.value)} rows={4} />
      </div>
      <div className="bg-white p-8 rounded-3xl border border-salvia/10 shadow-sm space-y-4">
        <h3 className="text-xs font-bold text-salvia uppercase border-b border-salvia/10 pb-2">🔬 Diagnóstico & Conduta</h3>
        <TextArea label="Diagnóstico Suspeito/Definitivo" value={formData.suspectedDiagnosis} onChange={(e: any) => set('suspectedDiagnosis', e.target.value)} rows={3} />
        <TextArea label="Plano Terapêutico" value={formData.treatment} onChange={(e: any) => set('treatment', e.target.value)} rows={4} />
      </div>
      <div className="flex justify-end gap-4">
        <button onClick={onCancel} className="px-8 py-3 border border-salvia/30 text-salvia rounded-xl text-xs font-bold uppercase">Cancelar</button>
        <button onClick={onSave} className="px-8 py-3 bg-petroleo text-white rounded-xl text-xs font-bold uppercase shadow-lg shadow-petroleo/20">
          <Save size={16} className="inline mr-2" /> Salvar Atendimento
        </button>
      </div>
    </div>
  );
}

function RecordDetail({ record, animal, client, onBack, onEdit, onFinalize }: any) {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [exams, setExams] = useState<ExamRequest[]>([]);
  
  useEffect(() => {
    setPrescriptions(storage.prescriptions.getByRecord(record.id));
    setExams(storage.examRequests.getByRecord(record.id));
  }, [record.id]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-salvia hover:text-petroleo text-xs font-bold uppercase transition-colors">
          <ArrowLeft size={16} /> Voltar
        </button>
        <div className="flex items-center gap-3">
          {record.status === 'Em Andamento' && (
            <button onClick={onFinalize} className="bg-green-600 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase">Finalizar</button>
          )}
          <button onClick={onEdit} className="bg-offwhite text-petroleo px-4 py-2 rounded-xl text-xs font-bold uppercase border border-salvia/20">Editar</button>
        </div>
      </div>
      <div className="bg-white p-8 rounded-3xl border border-salvia/10 shadow-sm space-y-6">
        <div className="flex justify-between items-start border-b border-salvia/10 pb-4">
          <div>
            <h3 className="text-xl font-black text-petroleo uppercase">{animal?.name || '?'}</h3>
            <p className="text-xs text-salvia font-bold uppercase">{animal?.species} · {animal?.breed} · {new Date(record.date).toLocaleDateString('pt-BR')}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${record.status === 'Finalizado' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{record.status}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <DetailSection title="📋 Anamnese" label="Queixa Principal" value={record.chiefComplaint} />
            <DetailSection title="" label="Histórico" value={record.anamnesis} />
          </div>
          <div className="space-y-4">
            <DetailSection title="🩺 Exame Físico" label="Peso" value={record.weight ? `${record.weight} kg` : ''} />
            <DetailSection title="" label="Conduta" value={record.treatment} />
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailSection({ title, label, value }: any) {
  if (!value) return null;
  return (
    <div>
      {title && <h3 className="text-xs font-bold text-salvia uppercase mb-2">{title}</h3>}
      <span className="text-[9px] font-black text-salvia/40 uppercase block mb-1">{label}</span>
      <p className="text-xs text-grafite whitespace-pre-wrap">{value}</p>
    </div>
  );
}

export const ReceituarioSimples = () => (
  <DocumentTemplate title="Receituário Simples" size="A5">
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4"><Field label="Paciente" /><Field label="Espécie/Raça" /></div>
      <Field label="Proprietário" />
      <TextArea label="Prescrição e Orientações" rows={12} />
    </div>
  </DocumentTemplate>
);

export const SolicitacaoExames = () => (
  <DocumentTemplate title="Solicitação de Exames" size="A4">
    <div className="space-y-6">
      <Field label="Paciente" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xs font-bold text-petroleo uppercase mb-3">Hematologia</h3>
          <Checkbox label="Hemograma Completo" /><Checkbox label="Pesquisa de Hemoparasitas" />
        </div>
      </div>
      <TextArea label="Observações Adicionais" rows={3} />
    </div>
  </DocumentTemplate>
);
