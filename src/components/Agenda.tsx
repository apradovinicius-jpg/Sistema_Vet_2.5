import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, Filter, CheckCircle2, XCircle, AlertCircle, MoreVertical, X, Play, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { storage } from '../services/storage';
import { Appointment, Animal, Client } from '../types';
import { Field, TextArea } from './DocumentTemplates';

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const TYPES: Appointment['type'][] = ['Consulta', 'Vacina', 'Cirurgia', 'Retorno', 'Exame'];
const STATUSES: Appointment['status'][] = ['Agendado', 'Confirmado', 'Em Atendimento', 'Finalizado', 'Cancelado'];
const HOURS = ['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','12:00','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00'];

const statusColors: Record<string, string> = {
  'Agendado': 'bg-blue-100 text-blue-700 border-blue-200',
  'Confirmado': 'bg-green-100 text-green-700 border-green-200',
  'Em Atendimento': 'bg-amber-100 text-amber-700 border-amber-200',
  'Finalizado': 'bg-gray-100 text-gray-600 border-gray-200',
  'Cancelado': 'bg-red-100 text-red-600 border-red-200',
};

const typeColors: Record<string, string> = {
  'Consulta': 'bg-petroleo/10 text-petroleo',
  'Vacina': 'bg-green-100 text-green-700',
  'Cirurgia': 'bg-red-50 text-red-600',
  'Retorno': 'bg-purple-100 text-purple-700',
  'Exame': 'bg-blue-50 text-blue-600',
};

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

function MiniCalendar({ selectedDate, onSelectDate }: { selectedDate: string; onSelectDate: (d: string) => void }) {
  const [viewMonth, setViewMonth] = useState(() => {
    const d = selectedDate ? new Date(selectedDate + 'T00:00:00') : new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().split('T')[0];

  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const prevMonth = () => setViewMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setViewMonth(new Date(year, month + 1, 1));

  const toDateStr = (day: number) => `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <button onClick={prevMonth} className="p-1 hover:bg-salvia/10 rounded-lg transition-colors"><ChevronLeft size={16} className="text-salvia" /></button>
        <span className="text-xs font-bold text-grafite uppercase">{MONTHS[month]} {year}</span>
        <button onClick={nextMonth} className="p-1 hover:bg-salvia/10 rounded-lg transition-colors"><ChevronRight size={16} className="text-salvia" /></button>
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {WEEKDAYS.map(d => <div key={d} className="text-center text-[9px] font-bold text-salvia/50 uppercase py-1">{d}</div>)}
        {days.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const dateStr = toDateStr(day);
          const isSelected = dateStr === selectedDate;
          const isToday = dateStr === today;
          return (
            <button key={i} onClick={() => onSelectDate(dateStr)}
              className={`aspect-square flex items-center justify-center rounded-lg text-xs font-bold transition-all ${
                isSelected ? 'bg-petroleo text-white' :
                isToday ? 'bg-salvia/20 text-petroleo' :
                'hover:bg-salvia/10 text-grafite'
              }`}>
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const Agenda = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [filter, setFilter] = useState<string>('Todos');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Appointment>>({});
  const [showActions, setShowActions] = useState<string | null>(null);

  useEffect(() => { reload(); }, []);

  const reload = () => {
    setAppointments(storage.appointments.getAll().sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      return dateCompare !== 0 ? dateCompare : a.time.localeCompare(b.time);
    }));
    setAnimals(storage.animals.getAll());
    setClients(storage.clients.getAll());
  };

  const getAnimalName = (id: string) => animals.find(a => a.id === id)?.name || 'Desconhecido';
  const getAnimalSpecies = (id: string) => { const a = animals.find(x => x.id === id); return a ? `${a.species} · ${a.breed}` : ''; };
  const getClientName = (id: string) => clients.find(c => c.id === id)?.name || 'Desconhecido';
  const getClientByAnimal = (animalId: string) => {
    const animal = animals.find(a => a.id === animalId);
    return animal ? clients.find(c => c.id === animal.ownerId) : null;
  };

  const dayAppointments = appointments.filter(a => a.date === selectedDate);
  const filteredAppointments = filter === 'Todos'
    ? dayAppointments
    : dayAppointments.filter(a => a.status === filter);

  const todayCount = appointments.filter(a => a.date === new Date().toISOString().split('T')[0]);
  const summaryStats = {
    agendados: todayCount.filter(a => a.status === 'Agendado').length,
    confirmados: todayCount.filter(a => a.status === 'Confirmado').length,
    emAtendimento: todayCount.filter(a => a.status === 'Em Atendimento').length,
    finalizados: todayCount.filter(a => a.status === 'Finalizado').length,
  };

  const handleNew = () => {
    setFormData({ date: selectedDate, time: '09:00', type: 'Consulta', status: 'Agendado', notes: '' });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (app: Appointment) => {
    setFormData({ ...app });
    setEditingId(app.id);
    setShowForm(true);
    setShowActions(null);
  };

  const handleSave = () => {
    if (!formData.animalId) return alert('Selecione um paciente');
    if (!formData.date || !formData.time) return alert('Data e horário são obrigatórios');

    const clientByAnimal = getClientByAnimal(formData.animalId!);

    const appointment: Appointment = {
      id: editingId || uid(),
      animalId: formData.animalId || '',
      clientId: formData.clientId || clientByAnimal?.id || '',
      date: formData.date || selectedDate,
      time: formData.time || '09:00',
      type: (formData.type as any) || 'Consulta',
      status: (formData.status as any) || 'Agendado',
      notes: formData.notes || '',
    };

    storage.appointments.save(appointment);
    setShowForm(false);
    setFormData({});
    setEditingId(null);
    reload();
  };

  const handleStatusChange = (id: string, status: Appointment['status']) => {
    storage.appointments.updateStatus(id, status);
    setShowActions(null);
    reload();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Deseja excluir este agendamento?')) {
      storage.appointments.delete(id);
      setShowActions(null);
      reload();
    }
  };

  const formatSelectedDate = () => {
    const d = new Date(selectedDate + 'T00:00:00');
    const dayName = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'][d.getDay()];
    return `${dayName}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-salvia/10 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-petroleo uppercase tracking-tight">Agenda Clínica</h2>
          <p className="text-xs text-salvia font-bold uppercase tracking-widest">Gestão de Consultas e Procedimentos</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <select value={filter} onChange={(e) => setFilter(e.target.value)}
              className="appearance-none bg-offwhite border border-salvia/20 rounded-xl px-4 py-2 pr-10 text-xs font-bold text-grafite focus:ring-2 focus:ring-petroleo/20 outline-none transition-all">
              <option>Todos</option>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
            <Filter size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-salvia pointer-events-none" />
          </div>
          <button onClick={handleNew}
            className="flex items-center gap-2 bg-petroleo text-white px-6 py-2 rounded-xl text-xs font-bold uppercase hover:bg-petroleo/90 transition-all shadow-lg shadow-petroleo/20">
            <Plus size={16} /> Novo Agendamento
          </button>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="bg-white p-8 rounded-3xl border border-petroleo/20 shadow-xl space-y-6 relative">
          <button onClick={() => { setShowForm(false); setFormData({}); }} className="absolute top-4 right-4 p-2 hover:bg-salvia/10 rounded-lg"><X size={18} className="text-salvia" /></button>
          <h3 className="text-lg font-black text-petroleo uppercase">{editingId ? 'Editar' : 'Novo'} Agendamento</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Paciente *</label>
                <select value={formData.animalId || ''} onChange={(e) => {
                  const animal = animals.find(a => a.id === e.target.value);
                  const client = animal ? clients.find(c => c.id === animal.ownerId) : null;
                  setFormData({ ...formData, animalId: e.target.value, clientId: client?.id || '' });
                }} className="w-full bg-offwhite border border-salvia/20 rounded-xl px-4 py-2.5 text-xs font-medium focus:ring-2 focus:ring-petroleo/20 outline-none">
                  <option value="">Selecione o paciente...</option>
                  {animals.map(a => {
                    const owner = clients.find(c => c.id === a.ownerId);
                    return <option key={a.id} value={a.id}>{a.name} ({a.species}) — {owner?.name || '?'}</option>;
                  })}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Data *" type="date" value={formData.date} onChange={(e: any) => setFormData({ ...formData, date: e.target.value })} />
                <div>
                  <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Horário *</label>
                  <select value={formData.time || '09:00'} onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-offwhite border border-salvia/20 rounded-xl px-4 py-2.5 text-xs font-medium focus:ring-2 focus:ring-petroleo/20 outline-none">
                    {HOURS.map(h => <option key={h}>{h}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Tipo</label>
                  <select value={formData.type || 'Consulta'} onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full bg-offwhite border border-salvia/20 rounded-xl px-4 py-2.5 text-xs font-medium focus:ring-2 focus:ring-petroleo/20 outline-none">
                    {TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Status</label>
                  <select value={formData.status || 'Agendado'} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full bg-offwhite border border-salvia/20 rounded-xl px-4 py-2.5 text-xs font-medium focus:ring-2 focus:ring-petroleo/20 outline-none">
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <TextArea label="Observações / Motivo" value={formData.notes} onChange={(e: any) => setFormData({ ...formData, notes: e.target.value })} rows={6} />

              {formData.animalId && (
                <div className="p-4 bg-offwhite rounded-2xl border border-salvia/10">
                  <p className="text-[10px] font-bold text-salvia uppercase mb-2">Resumo do Paciente</p>
                  <div className="text-xs text-grafite space-y-1">
                    <p><strong>{getAnimalName(formData.animalId)}</strong> · {getAnimalSpecies(formData.animalId)}</p>
                    <p className="text-grafite/50">Tutor: {formData.clientId ? getClientName(formData.clientId) : '—'}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4 border-t border-salvia/10">
            <button onClick={() => { setShowForm(false); setFormData({}); }} className="px-8 py-3 border border-salvia/30 text-salvia rounded-xl text-xs font-bold uppercase hover:bg-salvia/5 transition-all">Cancelar</button>
            <button onClick={handleSave} className="px-8 py-3 bg-petroleo text-white rounded-xl text-xs font-bold uppercase hover:bg-petroleo/90 transition-all shadow-lg shadow-petroleo/20">
              {editingId ? 'Salvar Alterações' : 'Agendar'}
            </button>
          </div>
        </div>
      )}

      {/* Layout: Calendar + List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-salvia/10 shadow-sm">
            <MiniCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          </div>

          <div className="bg-white p-5 rounded-2xl border border-salvia/10 shadow-sm">
            <h3 className="text-xs font-bold text-grafite/40 uppercase tracking-widest mb-4">Resumo de Hoje</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 bg-blue-50 rounded-xl border border-blue-100">
                <span className="text-[10px] font-bold text-blue-700 uppercase">Agendados</span>
                <span className="text-lg font-black text-blue-700">{summaryStats.agendados}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-green-50 rounded-xl border border-green-100">
                <span className="text-[10px] font-bold text-green-700 uppercase">Confirmados</span>
                <span className="text-lg font-black text-green-700">{summaryStats.confirmados}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-amber-50 rounded-xl border border-amber-100">
                <span className="text-[10px] font-bold text-amber-700 uppercase">Em Atendimento</span>
                <span className="text-lg font-black text-amber-700">{summaryStats.emAtendimento}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-[10px] font-bold text-gray-600 uppercase">Finalizados</span>
                <span className="text-lg font-black text-gray-600">{summaryStats.finalizados}</span>
              </div>
            </div>
          </div>

          <div className="bg-grafite text-offwhite p-5 rounded-2xl shadow-lg">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-salvia mb-3">Total Geral</h3>
            <div className="text-3xl font-black">{appointments.length}</div>
            <p className="text-[10px] text-offwhite/50 uppercase mt-1">agendamentos no sistema</p>
          </div>
        </div>

        {/* Appointments for Selected Date */}
        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-grafite">
              📅 {formatSelectedDate()}
              <span className="text-salvia font-normal ml-2">({filteredAppointments.length} agendamento{filteredAppointments.length !== 1 ? 's' : ''})</span>
            </h3>
          </div>

          {filteredAppointments.length === 0 ? (
            <div className="bg-white p-16 rounded-2xl border border-dashed border-salvia/30 flex flex-col items-center justify-center text-center">
              <CalendarIcon size={40} className="text-salvia/30 mb-4" />
              <h3 className="text-sm font-bold text-grafite uppercase">Nenhum agendamento</h3>
              <p className="text-xs text-salvia max-w-xs mt-2">Não há consultas para esta data e filtro selecionados.</p>
              <button onClick={handleNew} className="mt-4 flex items-center gap-2 bg-petroleo text-white px-5 py-2 rounded-xl text-xs font-bold uppercase hover:bg-petroleo/90 transition-all">
                <Plus size={14} /> Agendar
              </button>
            </div>
          ) : (
            filteredAppointments.map((app) => (
              <div key={app.id} className="group bg-white p-5 rounded-2xl border border-salvia/10 shadow-sm hover:shadow-md transition-all relative">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Time Block */}
                  <div className="flex flex-row sm:flex-col items-center justify-center w-full sm:w-20 h-auto sm:h-20 bg-offwhite rounded-xl border border-salvia/5 text-petroleo gap-2 sm:gap-0 py-2 sm:py-0">
                    <span className="text-xl sm:text-2xl font-black">{app.time}</span>
                    <span className="text-[10px] font-bold uppercase opacity-50 sm:mt-0.5">
                      {app.date.split('-')[2]}/{app.date.split('-')[1]}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 w-full">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full border uppercase ${statusColors[app.status] || ''}`}>
                        {app.status}
                      </span>
                      <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase ${typeColors[app.type] || 'bg-offwhite text-grafite'}`}>
                        {app.type}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-grafite uppercase truncate">{getAnimalName(app.animalId)}</h4>
                    <p className="text-[10px] text-salvia truncate">
                      {getAnimalSpecies(app.animalId)} · Tutor: {getClientName(app.clientId)}
                    </p>
                    {app.notes && <p className="text-[10px] text-grafite/40 mt-1 truncate">{app.notes}</p>}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 w-full sm:w-auto justify-end border-t sm:border-t-0 border-salvia/5 pt-3 sm:pt-0 relative">
                    {app.status === 'Agendado' && (
                      <button onClick={() => handleStatusChange(app.id, 'Confirmado')} title="Confirmar"
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <CheckCircle2 size={18} />
                      </button>
                    )}
                    {app.status === 'Confirmado' && (
                      <button onClick={() => handleStatusChange(app.id, 'Em Atendimento')} title="Iniciar Atendimento"
                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                        <Play size={18} />
                      </button>
                    )}
                    {app.status === 'Em Atendimento' && (
                      <button onClick={() => handleStatusChange(app.id, 'Finalizado')} title="Finalizar"
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <CheckCircle2 size={18} />
                      </button>
                    )}
                    {app.status !== 'Cancelado' && app.status !== 'Finalizado' && (
                      <button onClick={() => handleStatusChange(app.id, 'Cancelado')} title="Cancelar"
                        className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                        <XCircle size={18} />
                      </button>
                    )}
                    <button onClick={() => handleEdit(app)} title="Editar"
                      className="p-2 text-salvia hover:bg-salvia/10 rounded-lg transition-colors">
                      <MoreVertical size={18} />
                    </button>
                    <button onClick={() => handleDelete(app.id)} title="Excluir"
                      className="p-2 text-red-300 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
