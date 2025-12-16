import React, { useState } from 'react';
import { Users, DollarSign, Scissors, CalendarCheck, TrendingUp, MoreVertical, Filter, Download, Clock, User } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { HOURLY_FLOW_DATA, MOCK_APPOINTMENTS, MOCK_STAFF, MOCK_SERVICES, MOCK_CLIENTS } from '../constants';
import Modal from './Modal';

const Dashboard: React.FC = () => {
  const [isNewAppointmentOpen, setIsNewAppointmentOpen] = useState(false);

  // Estados do formulário
  const [formData, setFormData] = useState({
    clientId: '',
    serviceId: '',
    staffId: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Novo Agendamento:", formData);
    // Aqui entraria a chamada: await supabase.from('appointments').insert(...)
    setIsNewAppointmentOpen(false);
    alert("Agendamento criado com sucesso!");
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Painel de Controle</h2>
          <p className="text-slate-500 text-sm">Bom dia, James. Aqui está o resumo de hoje.</p>
        </div>
        <button 
          onClick={() => setIsNewAppointmentOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
        >
          <CalendarCheck className="w-5 h-5" />
          <span>Novo Agendamento</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
              <TrendingUp className="w-3 h-3" /> +12%
            </span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Clientes Hoje</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-1">24</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-amber-50 rounded-xl">
              <DollarSign className="w-6 h-6 text-amber-600" />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
              <TrendingUp className="w-3 h-3" /> +5%
            </span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Receita Est.</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-1">R$ 1.250</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-slate-50 rounded-xl">
              <Scissors className="w-6 h-6 text-slate-600" />
            </div>
            <span className="text-xs font-medium text-slate-400">/ 6 Total</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Profissionais Ativos</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-1">5</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-50 rounded-xl">
              <CalendarCheck className="w-6 h-6 text-purple-600" />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
              <TrendingUp className="w-3 h-3" /> +8%
            </span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Serviços Agendados</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-1">32</h3>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Chart Section */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Fluxo de Agendamentos</h3>
              <p className="text-slate-500 text-sm">Volume de clientes por hora</p>
            </div>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button className="px-3 py-1 bg-white shadow-sm rounded-md text-xs font-bold text-slate-900">Hoje</button>
              <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-900">Semana</button>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={HOURLY_FLOW_DATA}>
                <XAxis 
                  dataKey="hour" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                  dy={10}
                />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="visits" radius={[4, 4, 0, 0]}>
                  {HOURLY_FLOW_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.visits >= 8 ? '#2563eb' : '#93c5fd'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Staff Section */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Equipe Online</h3>
            <button className="text-blue-600 text-sm font-bold hover:underline">Ver Todos</button>
          </div>
          <div className="space-y-4">
            {MOCK_STAFF.slice(0, 4).map((staff) => (
              <div key={staff.id} className="flex items-center gap-3">
                <div className="relative">
                  <img src={staff.avatar} alt={staff.name} className="w-12 h-12 rounded-full object-cover border border-slate-100" />
                  <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                    staff.status === 'Ativo' ? 'bg-green-500' : 'bg-amber-500'
                  }`}></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900">{staff.name}</p>
                  <p className="text-xs text-slate-500">{staff.status}</p>
                </div>
                <button className="p-2 rounded-full hover:bg-slate-50 text-slate-400 hover:text-blue-600 transition-colors">
                  <CalendarCheck className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Appointments Table */}
        <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-slate-900">Próximos Agendamentos</h3>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50">
                <Filter className="w-4 h-4" /> Filtrar
              </button>
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50">
                <Download className="w-4 h-4" /> Exportar
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Horário</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Cliente</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Serviço</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Profissional</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_APPOINTMENTS.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{apt.time}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={apt.clientAvatar} alt="" className="w-8 h-8 rounded-full" />
                        <span className="text-sm font-semibold text-slate-900">{apt.clientName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{apt.service}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{apt.staffName}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        apt.status === 'Concluído' ? 'bg-green-100 text-green-800' :
                        apt.status === 'Pendente' ? 'bg-blue-100 text-blue-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-blue-600">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal isOpen={isNewAppointmentOpen} onClose={() => setIsNewAppointmentOpen(false)} title="Novo Agendamento">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Cliente</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <select 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.clientId}
                onChange={(e) => setFormData({...formData, clientId: e.target.value})}
                required
              >
                <option value="">Selecione um cliente</option>
                {MOCK_CLIENTS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Serviço</label>
            <div className="relative">
              <Scissors className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <select 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.serviceId}
                onChange={(e) => setFormData({...formData, serviceId: e.target.value})}
                required
              >
                <option value="">Selecione um serviço</option>
                {MOCK_SERVICES.map(s => <option key={s.id} value={s.id}>{s.name} - R$ {s.price.toFixed(2)}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Profissional</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <select 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.staffId}
                onChange={(e) => setFormData({...formData, staffId: e.target.value})}
                required
              >
                <option value="">Selecione um profissional</option>
                {MOCK_STAFF.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Data</label>
                <input 
                  type="date"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                />
             </div>
             <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Hora</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="time"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    required
                  />
                </div>
             </div>
          </div>

          <div className="pt-4 flex justify-end gap-2">
            <button 
              type="button" 
              onClick={() => setIsNewAppointmentOpen(false)}
              className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all"
            >
              Confirmar
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Dashboard;