import { createClient } from '@supabase/supabase-js';

// =========================
// Types
// =========================

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

export interface FetchCoursesResult {
  courses: Course[];
  isDemoMode: boolean;
  error: string | null;
}

// =========================
// Mock Data Fallback
// =========================

export const MOCK_COURSES: Course[] = [
  {
    id: 'mock-1',
    title: 'Advanced React Patterns',
    progress: 78,
    icon_name: 'Atom',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-2',
    title: 'Next.js Server Actions',
    progress: 42,
    icon_name: 'Zap',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-3',
    title: 'Motion Design & Physics',
    progress: 95,
    icon_name: 'Activity',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-4',
    title: 'PostgreSQL & Supabase Core',
    progress: 15,
    icon_name: 'Database',
    created_at: new Date().toISOString(),
  },
];

// =========================
// Supabase Client
// =========================

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('SUPABASE_URL:', supabaseUrl);
console.log('SUPABASE_KEY_EXISTS:', !!supabaseAnonKey);

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// =========================
// Fetch Courses
// =========================

export async function getCourses(): Promise<FetchCoursesResult> {
  if (!supabase) {
    return {
      courses: MOCK_COURSES,
      isDemoMode: true,
      error:
        'Supabase environment variables not found. Showing demo data.',
    };
  }

  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Supabase Error:', error);

      return {
        courses: MOCK_COURSES,
        isDemoMode: true,
        error: error.message,
      };
    }

    return {
      courses: (data as Course[]) || [],
      isDemoMode: false,
      error: null,
    };
  } catch (err: any) {
    console.error('Unexpected Error:', err);

    return {
      courses: MOCK_COURSES,
      isDemoMode: true,
      error: err?.message || 'Unknown error',
    };
  }
}