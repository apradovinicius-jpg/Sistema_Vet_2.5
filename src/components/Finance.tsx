import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Plus, Search, Filter, Calendar, ArrowUpRight, ArrowDownRight, Tag, CreditCard, Trash2, Edit2 } from 'lucide-react';
import { storage } from '../services/storage';
import { Transaction } from '../types';

export const Finance = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Transaction>>({
    type: 'Receita',
    date: new Date().toISOString().split('T')[0],
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'Todos' | 'Receita' | 'Despesa'>('Todos');

  useEffect(() => {
    setTransactions(storage.transactions.getAll().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  }, []);

  const handleSave = () => {
    if (!formData.description || !formData.amount) return alert('Descrição e valor são obrigatórios');
    const newTx: Transaction = {
      id: formData.id || Math.random().toString(36).substr(2, 9),
      type: formData.type || 'Receita',
      category: formData.category || 'Outros',
      description: formData.description || '',
      amount: Number(formData.amount),
      date: formData.date || new Date().toISOString().split('T')[0],
      paymentMethod: formData.paymentMethod || 'Dinheiro',
      status: 'Confirmado',
      createdAt: formData.createdAt || new Date().toISOString(),
    };
    storage.transactions.save(newTx);
    setTransactions(storage.transactions.getAll().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setShowForm(false);
    setFormData({ type: 'Receita', date: new Date().toISOString().split('T')[0] });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Excluir esta transação?')) {
      storage.transactions.delete(id);
      setTransactions(storage.transactions.getAll().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
  };

  const totalRevenue = transactions.filter(t => t.type === 'Receita').reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'Despesa').reduce((acc, t) => acc + t.amount, 0);
  const balance = totalRevenue - totalExpenses;

  const filtered = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'Todos' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-petroleo uppercase tracking-tighter">Gestão Financeira</h2>
          <p className="text-xs text-salvia font-bold uppercase tracking-widest">Controle de Receitas e Despesas</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-petroleo text-white px-6 py-3 rounded-xl text-xs font-bold uppercase hover:bg-petroleo/90 transition-all shadow-lg shadow-petroleo/20"
        >
          <Plus size={16} /> Nova Transação
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-salvia/10 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <TrendingUp size={48} className="text-emerald-600" />
          </div>
          <h4 className="text-[10px] font-black text-salvia uppercase tracking-widest mb-1">Receitas Totais</h4>
          <p className="text-2xl font-black text-emerald-600">R$ {totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <div className="flex items-center gap-1 mt-2 text-[10px] font-bold text-emerald-600 uppercase">
            <ArrowUpRight size={12} /> Entrada de Caixa
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-salvia/10 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <TrendingDown size={48} className="text-rose-600" />
          </div>
          <h4 className="text-[10px] font-black text-salvia uppercase tracking-widest mb-1">Despesas Totais</h4>
          <p className="text-2xl font-black text-rose-600">R$ {totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <div className="flex items-center gap-1 mt-2 text-[10px] font-bold text-rose-600 uppercase">
            <ArrowDownRight size={12} /> Saída de Caixa
          </div>
        </div>

        <div className="bg-petroleo p-6 rounded-3xl shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform text-white">
            <DollarSign size={48} />
          </div>
          <h4 className="text-[10px] font-black text-salvia uppercase tracking-widest mb-1">Saldo Atual</h4>
          <p className="text-2xl font-black text-white">R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <div className="flex items-center gap-1 mt-2 text-[10px] font-bold text-salvia uppercase">
            {balance >= 0 ? 'Lucratividade Positiva' : 'Atenção ao Fluxo'}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-3xl border border-salvia/10 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-salvia/5 flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-salvia" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por descrição ou categoria..." 
              className="w-full bg-offwhite border border-salvia/20 rounded-xl pl-12 pr-4 py-2.5 text-xs font-medium focus:ring-2 focus:ring-petroleo/20 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setFilterType('Todos')}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${filterType === 'Todos' ? 'bg-petroleo text-white' : 'bg-offwhite text-salvia hover:bg-salvia/10'}`}
            >
              Todos
            </button>
            <button 
              onClick={() => setFilterType('Receita')}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${filterType === 'Receita' ? 'bg-emerald-600 text-white' : 'bg-offwhite text-salvia hover:bg-salvia/10'}`}
            >
              Receitas
            </button>
            <button 
              onClick={() => setFilterType('Despesa')}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${filterType === 'Despesa' ? 'bg-rose-600 text-white' : 'bg-offwhite text-salvia hover:bg-salvia/10'}`}
            >
              Despesas
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-offwhite/50 border-b border-salvia/10">
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest">Data / Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest">Descrição / Categoria</th>
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest">Pagamento</th>
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest text-right">Valor</th>
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-salvia/5">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-salvia/50 text-xs font-bold uppercase">Nenhuma transação encontrada</td>
                </tr>
              ) : (
                filtered.map(tx => (
                  <tr key={tx.id} className="hover:bg-offwhite/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="text-xs font-bold text-grafite">{new Date(tx.date).toLocaleDateString('pt-BR')}</div>
                      <div className="text-[9px] text-green-600 font-black uppercase tracking-tighter">{tx.status}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs font-bold text-grafite uppercase">{tx.description}</div>
                      <div className="flex items-center gap-1 text-[9px] text-salvia font-bold uppercase tracking-widest">
                        <Tag size={10} /> {tx.category}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs text-grafite font-medium">
                        <CreditCard size={14} className="text-salvia" />
                        {tx.paymentMethod}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className={`text-sm font-black ${tx.type === 'Receita' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {tx.type === 'Receita' ? '+' : '-'} R$ {tx.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setFormData(tx); setShowForm(true); }} className="p-2 text-salvia hover:bg-salvia/10 rounded-lg transition-colors"><Edit2 size={14} /></button>
                        <button onClick={() => handleDelete(tx.id)} className="p-2 text-rose-400 hover:bg-rose-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-petroleo/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-salvia/10 p-8 space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-petroleo uppercase tracking-tight">
                {formData.id ? 'Editar Transação' : 'Nova Transação'}
              </h3>
              <div className="flex bg-offwhite p-1 rounded-xl">
                <button 
                  onClick={() => setFormData({...formData, type: 'Receita'})}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${formData.type === 'Receita' ? 'bg-emerald-600 text-white' : 'text-salvia'}`}
                >
                  Receita
                </button>
                <button 
                  onClick={() => setFormData({...formData, type: 'Despesa'})}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${formData.type === 'Despesa' ? 'bg-rose-600 text-white' : 'text-salvia'}`}
                >
                  Despesa
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border-b border-salvia/10 pb-1">
                <span className="text-[9px] font-black text-salvia uppercase block mb-1">Descrição</span>
                <input 
                  type="text" 
                  value={formData.description || ''} 
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="Ex: Consulta Rex ou Pagamento Fornecedor"
                  className="w-full bg-transparent border-none p-0 text-sm font-bold text-grafite focus:ring-0 placeholder:text-grafite/20 uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="border-b border-salvia/10 pb-1">
                  <span className="text-[9px] font-black text-salvia uppercase block mb-1">Valor (R$)</span>
                  <input 
                    type="number" 
                    value={formData.amount || ''} 
                    onChange={e => setFormData({...formData, amount: e.target.value})}
                    placeholder="0,00"
                    className="w-full bg-transparent border-none p-0 text-sm font-bold text-grafite focus:ring-0"
                  />
                </div>
                <div className="border-b border-salvia/10 pb-1">
                  <span className="text-[9px] font-black text-salvia uppercase block mb-1">Data</span>
                  <input 
                    type="date" 
                    value={formData.date || ''} 
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-transparent border-none p-0 text-sm font-bold text-grafite focus:ring-0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Categoria</label>
                  <select 
                    value={formData.category || 'Outros'} 
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-offwhite border border-salvia/20 rounded-xl px-3 py-2 text-xs font-bold text-grafite focus:ring-2 focus:ring-petroleo/20 outline-none"
                  >
                    <option value="Serviços">Atendimentos / Serviços</option>
                    <option value="Vendas">Vendas de Produtos</option>
                    <option value="Medicamentos">Medicamentos</option>
                    <option value="Procedimentos">Cirurgias / Proc.</option>
                    <option value="Estrutura">Aluguel / Estrutura</option>
                    <option value="Equipamentos">Equipamentos</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Pagamento</label>
                  <select 
                    value={formData.paymentMethod || 'Dinheiro'} 
                    onChange={e => setFormData({...formData, paymentMethod: e.target.value})}
                    className="w-full bg-offwhite border border-salvia/20 rounded-xl px-3 py-2 text-xs font-bold text-grafite focus:ring-2 focus:ring-petroleo/20 outline-none"
                  >
                    <option value="Dinheiro">Dinheiro</option>
                    <option value="PIX">Transferência / PIX</option>
                    <option value="Cartão Crédito">Cartão de Crédito</option>
                    <option value="Cartão Débito">Cartão de Débito</option>
                    <option value="Boleto">Boleto Bancário</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button 
                onClick={() => setShowForm(false)}
                className="px-6 py-2.5 text-[10px] font-black text-salvia uppercase hover:bg-salvia/5 rounded-xl transition-all"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSave}
                className="px-8 py-2.5 bg-petroleo text-white text-[10px] font-black uppercase rounded-xl hover:bg-petroleo/90 transition-all shadow-lg shadow-petroleo/20"
              >
                Salvar Transação
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
