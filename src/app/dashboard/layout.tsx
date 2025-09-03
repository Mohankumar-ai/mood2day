import { DashboardLayout } from '@/components/dashboard-layout';

export const metadata = {
  title: 'MoodTrip',
  description: 'Social Adventure Planner',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
