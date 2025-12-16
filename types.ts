export type ViewState = 'dashboard' | 'agenda' | 'clients' | 'staff' | 'services' | 'financial';

export interface Client {
  id: string;
  name: string;
  phone: string;
  lastVisit: string;
  status: 'Ativo' | 'Inativo';
  avatar: string;
  joinDate: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  clientAvatar: string;
  service: string;
  staffName: string;
  time: string;
  status: 'Confirmado' | 'Pendente' | 'Concluído' | 'Cancelado';
  date: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'Ativo' | 'De Férias' | 'Tempo Integral';
  services: number;
  tags: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  active: boolean;
  category: 'Corte' | 'Barba' | 'Combo' | 'Tratamento';
  staffAvatars: string[];
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  type: 'Serviço' | 'Produto' | 'Despesa';
  amount: number;
  status: 'Concluído' | 'Pendente' | 'Reembolsado';
}