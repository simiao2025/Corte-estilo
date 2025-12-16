import { Client, Appointment, Staff, Service, Transaction } from './types';

export const MOCK_CLIENTS: Client[] = [
  { id: '1', name: 'Marcus Thorne', phone: '(11) 99019-2834', lastVisit: '24 Out, 2023', status: 'Ativo', avatar: 'https://i.pravatar.cc/150?u=1', joinDate: 'Out 2023' },
  { id: '2', name: 'David Miller', phone: '(11) 99948-1102', lastVisit: '01 Nov, 2023', status: 'Ativo', avatar: 'https://i.pravatar.cc/150?u=2', joinDate: 'Nov 2023' },
  { id: '3', name: 'James Wilson', phone: '(11) 9392-5581', lastVisit: '15 Set, 2023', status: 'Inativo', avatar: 'https://i.pravatar.cc/150?u=3', joinDate: 'Set 2023' },
  { id: '4', name: 'Robert Chen', phone: '(11) 9774-2093', lastVisit: '30 Out, 2023', status: 'Ativo', avatar: 'https://i.pravatar.cc/150?u=4', joinDate: 'Out 2023' },
  { id: '5', name: 'Michael Ross', phone: '(11) 9221-4500', lastVisit: '10 Out, 2023', status: 'Ativo', avatar: 'https://i.pravatar.cc/150?u=5', joinDate: 'Out 2023' },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: '1', clientName: 'Robert Fox', clientAvatar: 'https://i.pravatar.cc/150?u=6', service: 'Corte + Barba', staffName: 'James R.', time: '14:00', status: 'Concluído', date: 'Hoje' },
  { id: '2', clientName: 'Cody Fisher', clientAvatar: 'https://i.pravatar.cc/150?u=7', service: 'Fade Clássico', staffName: 'Michael T.', time: '14:30', status: 'Pendente', date: 'Hoje' },
  { id: '3', clientName: 'Jerome Simm', clientAvatar: 'https://i.pravatar.cc/150?u=8', service: 'Aparo de Barba', staffName: 'James R.', time: '14:45', status: 'Confirmado', date: 'Hoje' },
];

export const MOCK_STAFF: Staff[] = [
  { id: '1', name: 'Alex Rivera', role: 'Barbeiro Sênior', avatar: 'https://i.pravatar.cc/150?u=10', status: 'Ativo', services: 12, tags: ['Fade', 'Barba', 'Toalha Quente'] },
  { id: '2', name: 'Michael Chen', role: 'Estilista', avatar: 'https://i.pravatar.cc/150?u=11', status: 'Ativo', services: 8, tags: ['Corte Tesoura', 'Coloração'] },
  { id: '3', name: 'David Miller', role: 'Barbeiro', avatar: 'https://i.pravatar.cc/150?u=12', status: 'De Férias', services: 10, tags: ['Barba Tradicional', 'Máquina'] },
  { id: '4', name: 'Sarah Jones', role: 'Estilista Jr.', avatar: 'https://i.pravatar.cc/150?u=13', status: 'Ativo', services: 5, tags: ['Corte Infantil', 'Estilo'] },
];

export const MOCK_SERVICES: Service[] = [
  { id: '1', name: 'Corte Clássico', description: 'Corte padrão com tesoura e acabamento à máquina.', price: 35.00, duration: 45, active: true, category: 'Corte', staffAvatars: ['https://i.pravatar.cc/150?u=10', 'https://i.pravatar.cc/150?u=13'] },
  { id: '2', name: 'Barba Premium', description: 'Modelagem de barba com tratamento de toalha quente.', price: 25.00, duration: 30, active: true, category: 'Barba', staffAvatars: ['https://i.pravatar.cc/150?u=10'] },
  { id: '3', name: 'Combo Cavalheiro', description: 'Serviço completo de corte de cabelo e barba.', price: 55.00, duration: 75, active: true, category: 'Combo', staffAvatars: ['https://i.pravatar.cc/150?u=10', 'https://i.pravatar.cc/150?u=11', 'https://i.pravatar.cc/150?u=13'] },
  { id: '4', name: 'Corte Infantil', description: 'Corte simples para crianças menores de 12 anos.', price: 20.00, duration: 30, active: false, category: 'Corte', staffAvatars: ['https://i.pravatar.cc/150?u=13', 'https://i.pravatar.cc/150?u=11'] },
  { id: '5', name: 'Mestre do Fade', description: 'Fade na pele especializado com detalhamento.', price: 40.00, duration: 50, active: true, category: 'Corte', staffAvatars: ['https://i.pravatar.cc/150?u=10', 'https://i.pravatar.cc/150?u=11'] },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '24 Out, 2023', description: 'Corte + Barba (James O.)', type: 'Serviço', amount: 45.00, status: 'Concluído' },
  { id: '2', date: '24 Out, 2023', description: 'Reposição de Pomadas', type: 'Despesa', amount: -150.00, status: 'Concluído' },
  { id: '3', date: '23 Out, 2023', description: 'Óleo de Barba Premium', type: 'Produto', amount: 25.00, status: 'Concluído' },
  { id: '4', date: '22 Out, 2023', description: 'Conta de Luz', type: 'Despesa', amount: -320.00, status: 'Pendente' },
  { id: '5', date: '21 Out, 2023', description: 'Barba Completa (Robert M.)', type: 'Serviço', amount: 35.00, status: 'Reembolsado' },
];

export const HOURLY_FLOW_DATA = [
  { hour: '09h', visits: 3 },
  { hour: '10h', visits: 5 },
  { hour: '11h', visits: 6 },
  { hour: '12h', visits: 8 },
  { hour: '13h', visits: 10 },
  { hour: '14h', visits: 9 },
  { hour: '15h', visits: 7 },
  { hour: '16h', visits: 4 },
  { hour: '17h', visits: 4 },
];

export const FINANCIAL_DATA = [
  { week: 'Semana 1', revenue: 3200, expenses: 1100 },
  { week: 'Semana 2', revenue: 4100, expenses: 1500 },
  { week: 'Semana 3', revenue: 2800, expenses: 900 },
  { week: 'Semana 4', revenue: 3350, expenses: 700 },
];