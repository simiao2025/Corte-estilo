import React, { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, Scissors, Clock, User, Tag } from 'lucide-react';
import { MOCK_STAFF } from '../constants';
import Modal from './Modal';

const Staff: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    status: 'active'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Novo Membro:", formData);
    setIsModalOpen(false);
    alert("Profissional adicionado!");
  };

  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Gestão da Equipe</h2>
          <p className="text-slate-500">Gerencie barbeiros, horários e serviços vinculados.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Barbeiro</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
                type="text" 
                placeholder="Buscar profissional..." 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto p-1">
             <button className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-bold rounded-lg whitespace-nowrap">Todos</button>
             <button className="px-4 py-2 hover:bg-slate-50 text-slate-600 text-sm font-medium rounded-lg whitespace-nowrap">Ativos</button>
             <button className="px-4 py-2 hover:bg-slate-50 text-slate-600 text-sm font-medium rounded-lg whitespace-nowrap">De Férias</button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MOCK_STAFF.map((staff) => (
            <div key={staff.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 group flex flex-col overflow-hidden">
                <div className="p-5 flex-1">
                    <div className="flex justify-between items-start mb-4">
                        <div className="relative">
                            <img src={staff.avatar} alt={staff.name} className="w-16 h-16 rounded-xl object-cover shadow-md" />
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 border-2 border-white rounded-full ${
                                staff.status === 'Ativo' ? 'bg-green-500' : 'bg-amber-500'
                            }`} title={staff.status}></div>
                        </div>
                        <button className="text-slate-400 hover:text-blue-600 transition-colors">
                            <MoreVertical className="w-5 h-5" />
                        </button>
                    </div>
                    
                    <div className="mb-3">
                        <h3 className="text-lg font-bold text-slate-900 leading-tight">{staff.name}</h3>
                        <p className="text-sm font-medium text-blue-600 uppercase tracking-wide">{staff.role}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {staff.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded-md font-medium border border-slate-100">{tag}</span>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                        <Clock className="w-4 h-4" />
                        <span>Seg - Sex, 09:00 - 17:00</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Scissors className="w-4 h-4" />
                        <span>{staff.services} Serviços Ativos</span>
                    </div>
                </div>

                <div className="p-3 border-t border-slate-100 bg-slate-50 flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors flex items-center justify-center gap-2">
                        <Calendar className="w-4 h-4" /> Agenda
                    </button>
                </div>
            </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Profissional">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Nome Completo</label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                        type="text" 
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        required
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Cargo</label>
                <div className="relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <select
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.role}
                        onChange={e => setFormData({...formData, role: e.target.value})}
                        required
                    >
                        <option value="">Selecione...</option>
                        <option value="Barbeiro Sênior">Barbeiro Sênior</option>
                        <option value="Barbeiro">Barbeiro</option>
                        <option value="Estilista">Estilista</option>
                    </select>
                </div>
            </div>
            
            <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg">Cancelar</button>
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg">Salvar</button>
            </div>
        </form>
      </Modal>
    </div>
  );
};

export default Staff;