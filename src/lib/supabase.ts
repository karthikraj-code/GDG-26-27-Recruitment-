import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Debug: Log environment variables (only in development)
if (import.meta.env.DEV) {
  console.log('Supabase Config Check:', {
    hasUrl: !!supabaseUrl,
    hasKey: !!supabaseAnonKey,
    urlLength: supabaseUrl?.length || 0,
    keyLength: supabaseAnonKey?.length || 0,
  });
}

// Create Supabase client only if credentials are provided
// This prevents errors when environment variables are not set
let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey && supabaseUrl.trim() !== '' && supabaseAnonKey.trim() !== '') {
  try {
    supabase = createClient(supabaseUrl.trim(), supabaseAnonKey.trim());
  } catch (error) {
    console.error('Failed to create Supabase client:', error);
    console.warn('Please check your .env file has valid VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY. See ENV_SETUP.md for instructions.');
  }
} else {
  console.warn(
    '⚠️ Supabase is not configured!\n' +
    '1. Create a .env file in the root directory\n' +
    '2. Add: VITE_SUPABASE_URL=your_url\n' +
    '3. Add: VITE_SUPABASE_ANON_KEY=your_key\n' +
    '4. RESTART your dev server (stop and start npm run dev)\n' +
    'See ENV_SETUP.md for detailed instructions.'
  );
}

// Export a function that checks if Supabase is configured
export const isSupabaseConfigured = () => supabase !== null;

// Export the client (may be null if not configured)
export { supabase };

