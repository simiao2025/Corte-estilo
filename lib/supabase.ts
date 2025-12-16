import { createClient } from '@supabase/supabase-js';

// Detectar ambiente (Vite usa import.meta.env, Create React App usa process.env)
const getEnvVar = (key: string) => {
  const meta = import.meta as any;
  if (typeof meta !== 'undefined' && meta.env) {
    return meta.env[key];
  }
  // Fallback seguro se process não estiver definido no navegador
  try {
    return process.env[key];
  } catch (e) {
    return undefined;
  }
};

const SUPABASE_URL = getEnvVar('VITE_SUPABASE_URL') || 'https://sua-url-do-projeto.supabase.co';
const SUPABASE_ANON_KEY = getEnvVar('VITE_SUPABASE_KEY') || 'sua-chave-anonima-publica';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);