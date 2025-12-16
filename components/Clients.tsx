import React, { useState } from 'react';
import { Search, Filter, Download, History, Edit, Ban, Plus, UserPlus, Star, Mail, Phone, User } from 'lucide-react';
import { MOCK_CLIENTS } from '../constants';
import Modal from './Modal';

const Clients: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Novo Cliente:", formData);
    // await supabase.from('clients').insert(formData)
    setIsModalOpen(false);
    alert("Cliente cadastrado com sucesso!");
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gestão de Clientes</h2>
          <p className="text-slate-500 text-sm">Gerencie sua base de clientes e histórico de visitas.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Cliente</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
           <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-blue-50 rounded-lg"><UserPlus className="w-5 h-5 text-blue-600"/></div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">+12%</span>
           </div>
           <p className="text-slate-500 text-sm font-medium">Total de Clientes</p>
           <p className="text-2xl font-bold text-slate-900">1.248</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
           <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-purple-50 rounded-lg"><Star className="w-5 h-5 text-purple-600"/></div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">+5%</span>
           </div>
           <p className="text-slate-500 text-sm font-medium">Taxa de Retenção</p>
           <p className="text-2xl font-bold text-slate-900">88%</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col flex-1 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                    type="text" 
                    placeholder="Buscar por nome, telefone..." 
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 text-slate-600 bg-white border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50">
                    <Filter className="w-4 h-4" /> Filtros
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 text-slate-600 bg-white border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50">
                    <Download className="w-4 h-4" /> Exportar
                </button>
            </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                        <th className="px-6 py-4 w-12"><input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" /></th>
                        <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Cliente</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Telefone</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Última Visita</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Status</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider text-right">Ações</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {MOCK_CLIENTS.map((client) => (
                        <tr key={client.id} className="hover:bg-slate-50/80 transition-colors group">
                             <td className="px-6 py-4"><input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" /></td>
                             <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <img src={client.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">{client.name}</p>
                                        <p className="text-xs text-slate-500">Entrou em {client.joinDate}</p>
                                    </div>
                                </div>
                             </td>
                             <td className="px-6 py-4 text-sm font-medium text-slate-600 font-mono">{client.phone}</td>
                             <td className="px-6 py-4 text-sm text-slate-600">{client.lastVisit}</td>
                             <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                    client.status === 'Ativo' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
                                }`}>
                                    {client.status}
                                </span>
                             </td>
                             <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Histórico"><History className="w-4 h-4" /></button>
                                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Editar"><Edit className="w-4 h-4" /></button>
                                    <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Banir"><Ban className="w-4 h-4" /></button>
                                </div>
                             </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-slate-200 flex items-center justify-between bg-slate-50">
            <p className="text-sm text-slate-500">Mostrando <span className="font-bold text-slate-900">1-5</span> de <span className="font-bold text-slate-900">1.248</span></p>
            <div className="flex gap-1">
                <button className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-500 text-sm hover:bg-slate-100">Ant</button>
                <button className="px-3 py-1 rounded-lg bg-blue-600 text-white text-sm font-bold">1</button>
                <button className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-500 text-sm hover:bg-slate-100">2</button>
                <button className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-500 text-sm hover:bg-slate-100">Próx</button>
            </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Cliente">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Nome Completo</label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                        type="text" 
                        placeholder="Ex: João da Silva"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        required
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Telefone</label>
                <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                        type="tel" 
                        placeholder="(11) 99999-9999"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        required
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Email (Opcional)</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                        type="email" 
                        placeholder="cliente@email.com"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Observações</label>
                <textarea 
                    placeholder="Preferências, alergias, etc."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
                    value={formData.notes}
                    onChange={e => setFormData({...formData, notes: e.target.value})}
                />
            </div>
            <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg">Cancelar</button>
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg">Salvar Cliente</button>
            </div>
        </form>
      </Modal>
    </div>
  );
};

export default Clients;