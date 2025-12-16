import React from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const Agenda: React.FC = () => {
  const hours = Array.from({ length: 10 }, (_, i) => i + 9); // 09:00 to 18:00
  const days = [
    { name: 'Seg', date: '23' },
    { name: 'Ter', date: '24', active: true },
    { name: 'Qua', date: '25' },
    { name: 'Qui', date: '26' },
    { name: 'Sex', date: '27' },
    { name: 'Sáb', date: '28' },
    { name: 'Dom', date: '29' },
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex flex-col sm:flex-row items-center justify-between border-b border-slate-200 bg-white z-10">
        <div className="flex items-center gap-4 mb-4 sm:mb-0">
          <div className="flex items-center bg-slate-100 rounded-lg p-1">
            <button className="p-1 hover:bg-white rounded shadow-sm transition-all text-slate-600"><ChevronLeft className="w-5 h-5" /></button>
            <button className="p-1 hover:bg-white rounded shadow-sm transition-all text-slate-600"><ChevronRight className="w-5 h-5" /></button>
          </div>
          <h2 className="text-lg font-bold text-slate-900">Outubro 2023</h2>
          <button className="text-blue-600 text-sm font-bold hover:underline">Hoje</button>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg">
            <button className="px-3 py-1.5 text-sm font-medium text-slate-500 hover:text-slate-900">Mês</button>
            <button className="px-3 py-1.5 bg-white shadow-sm rounded text-sm font-bold text-slate-900">Semana</button>
            <button className="px-3 py-1.5 text-sm font-medium text-slate-500 hover:text-slate-900">Dia</button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Days Header */}
        <div className="grid grid-cols-8 border-b border-slate-200">
            <div className="p-4 border-r border-slate-200 flex items-center justify-center bg-slate-50">
                <span className="text-xs font-bold text-slate-400">GMT-3</span>
            </div>
            {days.map((day) => (
                <div key={day.date} className={`p-3 text-center border-r border-slate-200 last:border-r-0 ${day.active ? 'bg-blue-50/50' : ''}`}>
                    <p className={`text-xs font-medium uppercase mb-1 ${day.active ? 'text-blue-600' : 'text-slate-500'}`}>{day.name}</p>
                    <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center text-lg font-bold ${day.active ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'text-slate-900'}`}>
                        {day.date}
                    </div>
                </div>
            ))}
        </div>

        {/* Time Grid */}
        <div className="flex-1 overflow-y-auto">
            <div className="grid grid-cols-8 min-h-[800px] relative">
                 {/* Current Time Line Indicator (Mock position) */}
                 <div className="absolute w-full border-t-2 border-red-500 z-10 top-[28%] pointer-events-none opacity-80">
                    <div className="absolute -top-2.5 left-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-r">11:15</div>
                    <div className="absolute -top-1.5 left-[12.5%] w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
                 </div>

                {/* Time Column */}
                <div className="border-r border-slate-200 bg-slate-50">
                    {hours.map((hour) => (
                        <div key={hour} className="h-24 border-b border-slate-100 p-2 text-xs font-medium text-slate-400 text-right relative">
                            <span className="-top-2 relative">{hour}:00</span>
                        </div>
                    ))}
                </div>

                {/* Day Columns */}
                {days.map((day, i) => (
                    <div key={i} className={`border-r border-slate-200 relative ${day.active ? 'bg-blue-50/10' : ''}`}>
                        {/* Grid Lines */}
                        {hours.map((hour) => (
                            <div key={hour} className="h-24 border-b border-slate-100 border-dashed"></div>
                        ))}

                        {/* Mock Appointments */}
                        {day.active && (
                            <>
                                <div className="absolute top-[20px] left-1 right-1 h-20 bg-white border-l-4 border-blue-600 rounded shadow-sm hover:shadow-md transition-all cursor-pointer p-2 flex flex-col justify-between group">
                                    <div>
                                        <p className="text-xs font-bold text-slate-900 truncate">Marcus Johnson</p>
                                        <p className="text-[10px] text-slate-500 truncate">Corte & Barba</p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="text-[10px] font-medium text-slate-400">9:15 - 10:00</span>
                                    </div>
                                </div>

                                <div className="absolute top-[260px] left-1 w-[90%] h-16 bg-white border-l-4 border-emerald-500 rounded shadow-sm hover:shadow-md transition-all cursor-pointer p-2 flex flex-col justify-center group z-20">
                                    <p className="text-xs font-bold text-slate-900 truncate">Arthur Shelby</p>
                                    <p className="text-[10px] text-slate-500 truncate">Serviço Completo Deluxe</p>
                                </div>
                            </>
                        )}
                         {/* Another appointment on diff day */}
                         {i === 3 && (
                             <div className="absolute top-[140px] left-1 right-1 h-24 bg-white border-l-4 border-amber-500 rounded shadow-sm p-2 cursor-pointer">
                                 <p className="text-xs font-bold text-slate-900">Dave Chappelle</p>
                                 <p className="text-[10px] text-slate-500">Aparo</p>
                             </div>
                         )}
                    </div>
                ))}
            </div>
        </div>
      </div>
      
      {/* Floating Action Button (Mobile) */}
      <button className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-600/40 flex items-center justify-center z-50">
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
};

export default Agenda;