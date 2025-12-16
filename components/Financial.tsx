import React from 'react';
import { Calendar, Download, Wallet, CreditCard, PiggyBank, TrendingUp, TrendingDown, Search, MoreVertical } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FINANCIAL_DATA, MOCK_TRANSACTIONS } from '../constants';

const Financial: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Visão Financeira</h2>
          <p className="text-slate-500 text-sm mt-1">Acompanhe a receita mensal, gerencie despesas e analise margens de lucro.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
             <Calendar className="w-4 h-4" /> Outubro 2023
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-95">
             <Download className="w-4 h-4" /> Exportar CSV
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-start">
                <div className="p-2 bg-blue-50 rounded-lg"><Wallet className="w-6 h-6 text-blue-600"/></div>
                <span className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">
                    <TrendingUp className="w-3 h-3" /> 5%
                </span>
            </div>
            <div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Receita Total</p>
                <h3 className="text-3xl font-extrabold text-slate-900 mt-1">R$ 12.450,00</h3>
            </div>
         </div>
         
         <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-start">
                <div className="p-2 bg-red-50 rounded-lg"><CreditCard className="w-6 h-6 text-red-600"/></div>
                <span className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">
                    <TrendingDown className="w-3 h-3" /> 2%
                </span>
            </div>
            <div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Despesas Totais</p>
                <h3 className="text-3xl font-extrabold text-slate-900 mt-1">R$ 4.200,00</h3>
            </div>
         </div>

         <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-start">
                <div className="p-2 bg-emerald-50 rounded-lg"><PiggyBank className="w-6 h-6 text-emerald-600"/></div>
                <span className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">
                    <TrendingUp className="w-3 h-3" /> 8%
                </span>
            </div>
            <div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Lucro Líquido</p>
                <h3 className="text-3xl font-extrabold text-slate-900 mt-1">R$ 8.250,00</h3>
            </div>
         </div>
      </div>

      {/* Charts */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8">
         <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
                <h3 className="text-lg font-bold text-slate-900">Receita vs Despesas</h3>
                <p className="text-slate-500 text-sm">Comparação de fluxo de caixa para o período selecionado</p>
            </div>
            <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-slate-50">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                    <span className="text-xs font-medium text-slate-500">Receita</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-slate-50">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                    <span className="text-xs font-medium text-slate-500">Despesas</span>
                </div>
            </div>
         </div>
         <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={FINANCIAL_DATA} barGap={8}>
                    <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="revenue" fill="#2563eb" radius={[4,4,0,0]} barSize={32} />
                    <Bar dataKey="expenses" fill="#ef4444" radius={[4,4,0,0]} barSize={32} />
                </BarChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Transaction Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col flex-1">
         <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-6 border-b border-slate-200 bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-900">Transações Recentes</h3>
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="relative group grow md:grow-0">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-blue-600" />
                    <input type="text" placeholder="Buscar..." className="pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-blue-600 focus:border-blue-600 outline-none w-full md:w-64" />
                </div>
                <select className="pl-3 pr-8 py-2 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-blue-600 outline-none bg-white">
                    <option>Todos os Tipos</option>
                    <option>Serviço</option>
                    <option>Despesa</option>
                </select>
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Data</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Descrição</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Valor</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4"></th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                    {MOCK_TRANSACTIONS.map((tx) => (
                        <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{tx.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className="text-sm font-bold text-slate-900">{tx.description}</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    tx.type === 'Serviço' ? 'bg-blue-100 text-blue-800' :
                                    tx.type === 'Despesa' ? 'bg-gray-100 text-gray-800' :
                                    'bg-purple-100 text-purple-800'
                                }`}>
                                    {tx.type}
                                </span>
                            </td>
                            <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${tx.amount > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                {tx.amount > 0 ? '+' : ''}R$ {Math.abs(tx.amount).toFixed(2)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                    <div className={`h-2.5 w-2.5 rounded-full ${
                                        tx.status === 'Concluído' ? 'bg-emerald-500' : 
                                        tx.status === 'Pendente' ? 'bg-amber-400' : 'bg-slate-400'
                                    }`}></div>
                                    <span className="text-sm text-slate-700">{tx.status}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-slate-400 hover:text-blue-600"><MoreVertical className="w-5 h-5"/></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default Financial;