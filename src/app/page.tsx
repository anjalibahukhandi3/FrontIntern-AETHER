import { getCourses } from '@/lib/supabase';
import DashboardContainer from '@/components/DashboardContainer';

// Force dynamic rendering to fetch fresh data on every page request from Supabase
export const dynamic = 'force-dynamic';

export default async function Page() {
  // Fetch courses from Supabase Server-side (RSC)
  const { courses, isDemoMode, error } = await getCourses();

  return (
    <DashboardContainer
      initialCourses={courses}
      isDemoMode={isDemoMode}
      error={error}
    />
  );
}
