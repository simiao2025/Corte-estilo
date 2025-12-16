# 📄 PRD Técnico: Blade & Fade Management System

## 1. Visão Geral
Sistema de gestão SaaS para barbearias focado em agilidade operacional. Permite gerenciamento de agenda, base de clientes, equipe, catálogo de serviços e controle financeiro básico.

## 2. Arquitetura Técnica
*   **Frontend:** React 19, TailwindCSS, Recharts, Lucide Icons.
*   **Backend / BaaS:** Supabase (PostgreSQL, Auth, Storage, Edge Functions).
*   **Gerenciamento de Estado:** React Context API (estado local) e SWR ou React Query (recomendado para data fetching v2).
*   **Roteamento:** Renderização condicional baseada em estado (`currentView`).

## 3. Modelagem de Banco de Dados (Supabase/PostgreSQL)

### Tabelas Principais

#### 3.1. `profiles` (Extensão da tabela `auth.users`)
Armazena dados dos administradores/donos da barbearia.
*   `id`: UUID (PK, FK -> auth.users.id)
*   `full_name`: Text
*   `barbershop_name`: Text
*   `created_at`: Timestamptz

#### 3.2. `clients`
*   `id`: UUID (PK)
*   `full_name`: Text
*   `phone`: Text (Indexado para busca rápida)
*   `email`: Text (Opcional)
*   `notes`: Text (Preferências, alergias)
*   `status`: Text ('active', 'inactive', 'banned')
*   `created_at`: Timestamptz

#### 3.3. `staff`
*   `id`: UUID (PK)
*   `full_name`: Text
*   `role`: Text ('Barber', 'Stylist', 'Manager')
*   `avatar_url`: Text
*   `status`: Text ('active', 'on_leave', 'inactive')
*   `commission_rate`: Integer (0-100)
*   `work_hours`: JSONB (Ex: `{"mon": ["09:00", "18:00"]}`)

#### 3.4. `services`
*   `id`: UUID (PK)
*   `name`: Text
*   `description`: Text
*   `price`: Decimal(10,2)
*   `duration_minutes`: Integer
*   `category`: Text ('Hair', 'Beard', 'Combo', 'Treatment')
*   `is_active`: Boolean

#### 3.5. `appointments`
*   `id`: UUID (PK)
*   `client_id`: UUID (FK -> clients.id)
*   `staff_id`: UUID (FK -> staff.id)
*   `service_id`: UUID (FK -> services.id)
*   `start_time`: Timestamptz
*   `end_time`: Timestamptz (Calculado via service.duration)
*   `status`: Text ('confirmed', 'pending', 'completed', 'canceled', 'no_show')
*   `notes`: Text

#### 3.6. `transactions`
*   `id`: UUID (PK)
*   `appointment_id`: UUID (FK -> appointments.id, Nullable)
*   `description`: Text
*   `amount`: Decimal(10,2)
*   `type`: Text ('income', 'expense')
*   `category`: Text ('service', 'product', 'salary', 'utilities')
*   `date`: Date

## 4. Autenticação e Segurança
*   **Provider:** Supabase Auth (Email/Password).
*   **RLS (Row Level Security):** Todas as tabelas devem ter RLS ativado.
    *   *Política Padrão:* Permitir leitura/escrita para usuários autenticados (`auth.role() = 'authenticated'`).

## 5. Especificação Funcional das Telas e Formulários

### 5.1. Formulário de Agendamento (Modal)
*   **Entradas:**
    1.  **Seleção de Cliente:** Combobox com busca.
    2.  **Serviço:** Dropdown (mostra preço e duração).
    3.  **Profissional:** Dropdown.
    4.  **Data/Hora:** Inputs nativos ou Datepicker.
*   **Lógica:** Ao salvar, inserir em `appointments`.

### 5.2. Cadastro de Cliente (Modal)
*   **Campos:** Nome Completo (Obrigatório), Telefone (Obrigatório), Email, Notas.
*   **Lógica:** Inserir em `clients`.

### 5.3. Cadastro de Equipe
*   **Campos:** Nome, Cargo, Status.
*   **Lógica:** Inserir em `staff`.

### 5.4. Cadastro de Serviços
*   **Campos:** Nome, Categoria, Preço (R$), Duração (min), Descrição.
*   **Lógica:** Inserir em `services`.

### 5.5. Configurações
*   **Geral:** Nome da Barbearia, Horário de Funcionamento Global.
