import { createBrowserClient } from '@supabase/ssr';

export function createSupabaseBrowserClient() {
  // During build time, environment variables might not be available
  // Return null to handle gracefully during static generation
  if (typeof window === 'undefined') {
    // We're on the server during build time
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey ||
        supabaseUrl === 'YOUR_SUPABASE_URL_HERE' ||
        supabaseAnonKey === 'YOUR_SUPABASE_ANON_KEY_HERE') {
      console.warn('[Supabase Client] Environment variables not set during build time. This is expected during deployment.');
      return null;
    }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || typeof supabaseUrl !== 'string' || supabaseUrl.trim() === '' || supabaseUrl === 'https://pjgunpeixgizbrchqxpf.supabase.co') {
    console.error(`[Supabase Client] Supabase URL is not properly defined. Please check your NEXT_PUBLIC_SUPABASE_URL environment variable in a .env.local file, ensure it's your actual Supabase project URL, and that the development server was restarted.`);
    return null;
  }
  if (!supabaseAnonKey || typeof supabaseAnonKey !== 'string' || supabaseAnonKey.trim() === '' || supabaseAnonKey === 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBqZ3VucGVpeGdpemJyY2hxeHBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxNzE4NDEsImV4cCI6MjA3NTc0Nzg0MX0.3aURgq-k-IL1zPzyjll4ltmOuhbbgdFCQgg1rs_O_Jw') {
    console.error(`[Supabase Client] Supabase anonymous key is not properly defined. Please check your NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable in a .env.local file, ensure it's your actual Supabase anonymous key, and that the development server was restarted.`);
    return null;
  }

  try {
    const client = createBrowserClient(supabaseUrl, supabaseAnonKey);
    return client;
  } catch (e: any) {
    console.error("[Supabase Client] Error during Supabase client creation:", e);
    return null;
  }
}
