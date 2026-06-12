import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Create a single supabase client for interacting with your database
export const supabase = supabaseUrl && supabaseAnonKey && supabaseAnonKey !== 'TU_ANON_KEY_AQUI_POR_FAVOR_REEMPLAZALA'
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
