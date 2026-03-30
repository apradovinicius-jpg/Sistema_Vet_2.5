import React, { useState, useEffect } from 'react';
import { Package, Plus, Search, AlertTriangle, Trash2, Edit2, History, ChevronRight, ShoppingCart, ArrowDown, ArrowUp, BarChart3 } from 'lucide-react';
import { storage } from '../services/storage';
import { InventoryItem } from '../types';

export const Inventory = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<InventoryItem>>({
    quantity: 0,
    minQuantity: 5,
    unit: 'Unidade'
  });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setItems(storage.inventory.getAll().sort((a, b) => a.name.localeCompare(b.name)));
  }, []);

  const handleSave = () => {
    if (!formData.name) return alert('Nome do item é obrigatório');
    const newItem: InventoryItem = {
      id: formData.id || Math.random().toString(36).substr(2, 9),
      name: formData.name || '',
      category: formData.category || 'Outros',
      quantity: Number(formData.quantity) || 0,
      minQuantity: Number(formData.minQuantity) || 0,
      unit: formData.unit || 'Unidade',
      price: Number(formData.price) || 0,
      lastUpdated: new Date().toISOString(),
    };
    storage.inventory.save(newItem);
    setItems(storage.inventory.getAll().sort((a, b) => a.name.localeCompare(b.name)));
    setShowForm(false);
    setFormData({ quantity: 0, minQuantity: 5, unit: 'Unidade' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Remover este item do estoque?')) {
      storage.inventory.delete(id);
      setItems(storage.inventory.getAll().sort((a, b) => a.name.localeCompare(b.name)));
    }
  };

  const lowStockItems = items.filter(item => item.quantity <= item.minQuantity);
  const filtered = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-petroleo uppercase tracking-tighter">Estoque & Suprimentos</h2>
          <p className="text-xs text-salvia font-bold uppercase tracking-widest">Controle de Materiais e Medicamentos</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-petroleo text-white px-6 py-3 rounded-xl text-xs font-bold uppercase hover:bg-petroleo/90 transition-all shadow-lg shadow-petroleo/20"
          >
            <Plus size={16} /> Novo Item
          </button>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-salvia/10 shadow-sm">
          <h4 className="text-[10px] font-black text-salvia uppercase tracking-widest mb-1">Total de Itens</h4>
          <p className="text-2xl font-black text-grafite">{items.length}</p>
          <div className="flex items-center gap-1 mt-1 text-[9px] font-bold text-salvia uppercase">
            <Package size={10} /> Em Inventário
          </div>
        </div>

        <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100 shadow-sm">
          <h4 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-1">Estoque Baixo</h4>
          <p className="text-2xl font-black text-rose-700">{lowStockItems.length}</p>
          <div className="flex items-center gap-1 mt-1 text-[9px] font-bold text-rose-600 uppercase">
            <AlertTriangle size={10} /> Necessita Reposição
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-salvia/10 shadow-sm">
          <h4 className="text-[10px] font-black text-salvia uppercase tracking-widest mb-1">Categorias</h4>
          <p className="text-2xl font-black text-grafite">{new Set(items.map(i => i.category)).size}</p>
          <div className="flex items-center gap-1 mt-1 text-[9px] font-bold text-salvia uppercase">
            <BarChart3 size={10} /> Distintas
          </div>
        </div>

        <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Valor em Estoque</h4>
          <p className="text-xl font-black text-emerald-700">R$ {items.reduce((acc, i) => acc + (i.price * i.quantity), 0).toLocaleString('pt-BR')}</p>
          <div className="flex items-center gap-1 mt-1 text-[9px] font-bold text-emerald-600 uppercase">
            <ShoppingCart size={10} /> Ativo Estimado
          </div>
        </div>
      </div>

      {/* Alerts for Low Stock */}
      {lowStockItems.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-200 rounded-full flex items-center justify-center text-amber-700">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="text-xs font-black text-amber-900 uppercase">Atenção: Itens em Nível Crítico</p>
              <p className="text-[10px] text-amber-700 font-bold uppercase">{lowStockItems.map(i => i.name).join(', ')}</p>
            </div>
          </div>
          <button className="text-[10px] font-black text-amber-900 uppercase underline hover:no-underline">Gerar Lista de Compras</button>
        </div>
      )}

      {/* Inventory Table */}
      <div className="bg-white rounded-3xl border border-salvia/10 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-salvia/5 flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-salvia" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nome ou categoria..." 
              className="w-full bg-offwhite border border-salvia/20 rounded-xl pl-12 pr-4 py-2.5 text-xs font-medium focus:ring-2 focus:ring-petroleo/20 outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-offwhite/50 border-b border-salvia/10">
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest">Produto / Categoria</th>
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest text-center">Saldo Atual</th>
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest text-center">Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest text-right">Preço Unit.</th>
                <th className="px-6 py-4 text-[10px] font-black text-salvia uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-salvia/5">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-salvia/50 text-xs font-bold uppercase">Nenhum item em estoque</td>
                </tr>
              ) : (
                filtered.map(item => (
                  <tr key={item.id} className="hover:bg-offwhite/30 transition-colors group text-sm">
                    <td className="px-6 py-4">
                      <div className="font-bold text-grafite uppercase">{item.name}</div>
                      <div className="text-[9px] text-salvia font-bold uppercase tracking-widest">{item.category}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-black text-grafite">{item.quantity} <span className="text-[10px] text-salvia font-bold">{item.unit}(s)</span></div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                        item.quantity <= 0 ? 'bg-rose-100 text-rose-700' : 
                        item.quantity <= item.minQuantity ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {item.quantity <= 0 ? 'Esgotado' : item.quantity <= item.minQuantity ? 'Repor' : 'Ok'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-grafite">
                      R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-salvia hover:bg-salvia/10 rounded-lg"><ArrowDown size={14} /></button>
                        <button className="p-2 text-salvia hover:bg-salvia/10 rounded-lg"><ArrowUp size={14} /></button>
                        <button onClick={() => { setFormData(item); setShowForm(true); }} className="p-2 text-salvia hover:bg-salvia/10 rounded-lg"><Edit2 size={14} /></button>
                        <button onClick={() => handleDelete(item.id)} className="p-2 text-rose-400 hover:bg-rose-50 rounded-lg"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-petroleo/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-salvia/10 p-8 space-y-6 animate-in fade-in zoom-in duration-300">
            <h3 className="text-xl font-black text-petroleo uppercase tracking-tight">
              {formData.id ? 'Editar Produto' : 'Cadastrar Produto'}
            </h3>

            <div className="space-y-4">
              <div className="border-b border-salvia/10 pb-1">
                <span className="text-[9px] font-black text-salvia uppercase block mb-1">Nome do Produto</span>
                <input 
                  type="text" 
                  value={formData.name || ''} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="Ex: Vacina V10 ou Dipirona 500mg"
                  className="w-full bg-transparent border-none p-0 text-sm font-bold text-grafite focus:ring-0 placeholder:text-grafite/20 uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Categoria</label>
                  <select 
                    value={formData.category || 'Outros'} 
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-offwhite border border-salvia/20 rounded-xl px-3 py-2 text-xs font-bold text-grafite outline-none focus:ring-2 focus:ring-petroleo/20"
                  >
                    <option value="Medicamentos">Medicamentos</option>
                    <option value="Vacinas">Vacinas</option>
                    <option value="Suplementos">Suplementos</option>
                    <option value="Cirúrgico">Consumíveis Cirúrgicos</option>
                    <option value="Higiene">Higiene / Estética</option>
                    <option value="Escritório">Escritório</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-salvia uppercase tracking-widest mb-1.5">Unidade</label>
                  <select 
                    value={formData.unit || 'Unidade'} 
                    onChange={e => setFormData({...formData, unit: e.target.value})}
                    className="w-full bg-offwhite border border-salvia/20 rounded-xl px-3 py-2 text-xs font-bold text-grafite outline-none focus:ring-2 focus:ring-petroleo/20"
                  >
                    <option value="Unidade">Unidade</option>
                    <option value="Frasco">Frasco</option>
                    <option value="Caixa">Caixa</option>
                    <option value="Mililitro">Mililitro (ml)</option>
                    <option value="Miligrama">Miligrama (mg)</option>
                    <option value="Comprimido">Comprimido</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="border-b border-salvia/10 pb-1">
                  <span className="text-[9px] font-black text-salvia uppercase block mb-1">Saldo Atual</span>
                  <input type="number" value={formData.quantity || 0} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} className="w-full bg-transparent border-none p-0 text-sm font-bold text-grafite focus:ring-0" />
                </div>
                <div className="border-b border-salvia/10 pb-1">
                  <span className="text-[9px] font-black text-salvia uppercase block mb-1">Qtd. Mínima</span>
                  <input type="number" value={formData.minQuantity || 5} onChange={e => setFormData({...formData, minQuantity: Number(e.target.value)})} className="w-full bg-transparent border-none p-0 text-sm font-bold text-grafite focus:ring-0" />
                </div>
                <div className="border-b border-salvia/10 pb-1">
                  <span className="text-[9px] font-black text-salvia uppercase block mb-1">Preço Unit.</span>
                  <input type="number" value={formData.price || 0} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full bg-transparent border-none p-0 text-sm font-bold text-grafite focus:ring-0" />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button onClick={() => setShowForm(false)} className="px-6 py-2.5 text-[10px] font-black text-salvia uppercase hover:bg-salvia/5 rounded-xl">Cancelar</button>
              <button onClick={handleSave} className="px-8 py-2.5 bg-petroleo text-white text-[10px] font-black uppercase rounded-xl hover:bg-petroleo/90 shadow-lg shadow-petroleo/20">Salvar Item</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
