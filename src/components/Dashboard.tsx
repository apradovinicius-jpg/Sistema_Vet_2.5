import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, Dog, Calendar, AlertTriangle, Package, DollarSign, ArrowUpRight, ArrowDownRight, Clock, ClipboardList, Stethoscope, FileText, Cake, Syringe } from 'lucide-react';
import { storage } from '../services/storage';
import { Client, Animal, Appointment, Transaction, InventoryItem, MedicalRecord, ExamRequest } from '../types';

const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

export const Dashboard = () => {
  const [stats, setStats] = useState({
    clients: 0,
    animals: 0,
    todayAppointments: 0,
    totalAppointments: 0,
    revenue: 0,
    expenses: 0,
    lowStock: 0,
    pendingExams: 0,
    openRecords: 0,
  });
  const [todayApps, setTodayApps] = useState<Appointment[]>([]);
  const [recentRecords, setRecentRecords] = useState<MedicalRecord[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [lowStockItems, setLowStockItems] = useState<InventoryItem[]>([]);
  
  // New alerts
  const [birthdayAnimals, setBirthdayAnimals] = useState<Animal[]>([]);
  const [vaccineAlerts, setVaccineAlerts] = useState<Animal[]>([]);

  useEffect(() => {
    const cls = storage.clients.getAll();
    const ans = storage.animals.getAll();
    const apps = storage.appointments.getAll();
    const txs = storage.transactions.getAll();
    const inv = storage.inventory.getAll();
    const records = storage.medicalRecords.getAll();
    const exams = storage.examRequests.getAll();

    const todayDate = new Date();
    const todayStr = todayDate.toISOString().split('T')[0];
    const currentMonth = todayDate.getMonth() + 1;

    const todaysApps = apps
      .filter(a => a.date === todayStr && a.status !== 'Cancelado')
      .sort((a, b) => a.time.localeCompare(b.time));

    const revenue = txs.filter(t => t.type === 'Receita').reduce((acc, t) => acc + t.amount, 0);
    const expenses = txs.filter(t => t.type === 'Despesa').reduce((acc, t) => acc + t.amount, 0);
    const lowStock = inv.filter(i => i.quantity <= i.minQuantity);
    const pendingExams = exams.filter(e => e.status !== 'Concluído' && e.status !== 'Cancelado');
    const openRecords = records.filter(r => r.status === 'Em Andamento');
    const recent = records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

    // Birthday and Vaccine logic
    const bdays = ans.filter(a => {
      if (!a.birthDate) return false;
      const bMonth = parseInt(a.birthDate.split('-')[1]);
      return bMonth === currentMonth;
    });

    const vax = ans.filter(a => {
      if (!a.nextVaccinationDate) return false;
      const vMonth = parseInt(a.nextVaccinationDate.split('-')[1]);
      const vYear = parseInt(a.nextVaccinationDate.split('-')[0]);
      return vMonth === currentMonth && vYear === todayDate.getFullYear();
    });

    setStats({
      clients: cls.length,
      animals: ans.length,
      todayAppointments: todaysApps.length,
      totalAppointments: apps.length,
      revenue,
      expenses,
      lowStock: lowStock.length,
      pendingExams: pendingExams.length,
      openRecords: openRecords.length,
    });
    setTodayApps(todaysApps);
    setRecentRecords(recent);
    setAnimals(ans);
    setClients(cls);
    setTransactions(txs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5));
    setLowStockItems(lowStock);
    setBirthdayAnimals(bdays);
    setVaccineAlerts(vax);
  }, []);

  const getAnimalName = (id: string) => animals.find(a => a.id === id)?.name || '?';
  const getClientName = (id: string) => clients.find(c => c.id === id)?.name || '?';

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-petroleo uppercase tracking-tighter">Bem-vindo, Veterinário</h2>
          <p className="text-xs text-salvia font-bold uppercase tracking-[0.3em]">Visão Geral da Clínica em {MONTHS[new Date().getMonth()]}</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-salvia/10 shadow-sm">
          <Calendar size={16} className="text-salvia" />
          <span className="text-xs font-bold text-grafite uppercase">Hoje, {new Date().toLocaleDateString('pt-BR')}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Clientes" value={stats.clients} subtitle={`${stats.animals} pacientes`} color="bg-blue-50 text-blue-600" />
        <StatCard icon={Dog} label="Pacientes" value={stats.animals} subtitle={`${stats.openRecords} em atendimento`} color="bg-green-50 text-green-600" />
        <StatCard icon={Calendar} label="Agenda Hoje" value={stats.todayAppointments} subtitle={`${stats.totalAppointments} no total`} color="bg-amber-50 text-amber-600" />
        <StatCard icon={DollarSign} label="Saldo Mês" value={`R$ ${(stats.revenue - stats.expenses).toLocaleString('pt-BR')}`} subtitle={`Faturamento: R$ ${stats.revenue.toLocaleString('pt-BR')}`} color="bg-emerald-50 text-emerald-600" />
      </div>

      {/* Critical Alerts Bar */}
      <div className="flex flex-wrap gap-2">
        {stats.lowStock > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-100 rounded-lg animate-pulse">
            <AlertTriangle size={14} className="text-red-600" />
            <span className="text-[10px] font-black text-red-700 uppercase">{stats.lowStock} Itens com Estoque Baixo</span>
          </div>
        )}
        {birthdayAnimals.length > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 border border-purple-100 rounded-lg">
            <Cake size={14} className="text-purple-600" />
            <span className="text-[10px] font-black text-purple-700 uppercase">{birthdayAnimals.length} Aniversariantes do Mês</span>
          </div>
        )}
        {vaccineAlerts.length > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-lg">
            <Syringe size={14} className="text-blue-600" />
            <span className="text-[10px] font-black text-blue-700 uppercase">{vaccineAlerts.length} Vacinas para este Mês</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Records */}
          <div className="bg-white p-6 rounded-3xl border border-salvia/10 shadow-sm">
            <h3 className="text-xs font-black text-grafite/30 uppercase tracking-widest mb-6 flex items-center gap-2">
              <ClipboardList size={14} /> Atendimentos Recentes
            </h3>
            <div className="space-y-3">
              {recentRecords.length === 0 ? (
                <p className="text-center py-6 text-xs text-salvia/50 uppercase font-bold">Nenhum registro encontrado</p>
              ) : (
                recentRecords.map(r => (
                  <div key={r.id} className="flex items-center justify-between p-4 bg-offwhite rounded-2xl border border-salvia/5 hover:border-petroleo/20 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${r.status === 'Finalizado' ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                      <div>
                        <h5 className="text-xs font-bold text-grafite uppercase">{getAnimalName(r.animalId)}</h5>
                        <p className="text-[9px] text-salvia uppercase font-bold">{r.recordType} · {new Date(r.date).toLocaleDateString('pt-BR')}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-black text-petroleo uppercase">{r.veterinarian || 'Dr. Vinícius Prado'}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Birthday and Vaccine Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-salvia/10 shadow-sm">
              <h3 className="text-xs font-black text-purple-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Cake size={14} /> Aniversariantes de {MONTHS[new Date().getMonth()]}
              </h3>
              <div className="space-y-2">
                {birthdayAnimals.length === 0 ? (
                  <p className="text-[10px] text-salvia/40 uppercase font-bold py-2">Nenhum aniversariante</p>
                ) : (
                  birthdayAnimals.map(a => (
                    <div key={a.id} className="flex items-center justify-between text-xs p-2.5 bg-purple-50/50 rounded-xl">
                      <span className="font-bold text-grafite uppercase">{a.name}</span>
                      <span className="text-[10px] text-purple-600 font-bold">{a.birthDate.split('-')[2]}/{a.birthDate.split('-')[1]}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-salvia/10 shadow-sm">
              <h3 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Syringe size={14} /> Vacinas de {MONTHS[new Date().getMonth()]}
              </h3>
              <div className="space-y-2">
                {vaccineAlerts.length === 0 ? (
                  <p className="text-[10px] text-salvia/40 uppercase font-bold py-2">Nenhuma vacina prevista</p>
                ) : (
                  vaccineAlerts.map(a => (
                    <div key={a.id} className="flex items-center justify-between text-xs p-2.5 bg-blue-50/50 rounded-xl">
                      <span className="font-bold text-grafite uppercase">{a.name}</span>
                      <span className="text-[10px] text-blue-600 font-bold">{new Date(a.nextVaccinationDate + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Today's Agenda Preview */}
          <div className="bg-grafite text-offwhite p-6 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-petroleo/20 rounded-full -mr-16 -mt-16"></div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-salvia mb-5 flex items-center gap-2">
              <Clock size={14} /> Atendimentos de Hoje
            </h3>
            <div className="space-y-4 relative z-10">
              {todayApps.length === 0 ? (
                <p className="text-[10px] text-offwhite/40 uppercase font-bold py-4 text-center">Nenhum agendamento</p>
              ) : (
                todayApps.map(app => (
                  <div key={app.id} className="border-l-2 border-salvia pl-3 py-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs font-black">{app.time}</span>
                      <span className="text-[8px] font-black uppercase text-salvia">{app.status}</span>
                    </div>
                    <h5 className="text-[10px] font-bold uppercase truncate">{getAnimalName(app.animalId)}</h5>
                    <p className="text-[8px] text-offwhite/50 uppercase truncate">{app.type} • {getClientName(app.clientId)}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Actions / Links */}
          <div className="bg-white p-6 rounded-3xl border border-salvia/10 shadow-sm">
            <h3 className="text-xs font-black text-grafite/30 uppercase tracking-widest mb-4">Acesso Rápido</h3>
            <div className="grid grid-cols-2 gap-3">
              <QuickLink icon={FileText} label="Novo Prontuário" color="text-amber-600" />
              <QuickLink icon={Syringe} label="Nova Vacina" color="text-blue-600" />
              <QuickLink icon={ClipboardList} label="Agenda" color="text-petroleo" />
              <QuickLink icon={Package} label="Estoque" color="text-red-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function StatCard({ icon: Icon, label, value, subtitle, color }: { icon: any; label: string; value: any; subtitle: string; color: string }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-salvia/10 shadow-sm hover:shadow-md transition-all">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${color}`}>
        <Icon size={20} />
      </div>
      <h4 className="text-[10px] font-black text-salvia uppercase tracking-widest mb-1">{label}</h4>
      <p className="text-xl font-black text-grafite">{value}</p>
      <p className="text-[9px] text-grafite/40 uppercase font-bold mt-1">{subtitle}</p>
    </div>
  );
}

function QuickLink({ icon: Icon, label, color }: { icon: any; label: string; color: string }) {
  return (
    <button className="flex flex-col items-center justify-center p-3 bg-offwhite/50 rounded-2xl border border-salvia/5 hover:bg-offwhite hover:border-salvia/20 transition-all gap-2 group">
      <Icon size={18} className={`${color} group-hover:scale-110 transition-transform`} />
      <span className="text-[8px] font-black uppercase text-grafite text-center leading-tight">{label}</span>
    </button>
  );
}
