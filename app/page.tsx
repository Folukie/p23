import DashboardLayout from "./components/dashboard/dashboardlayout";
import RetentionRate from "./components/main/retentionRate";
import RevenueChart from "./components/main/revenueChart";
import ScheduledMeetings from "./components/main/scheduled";
import DashboardStats from "./components/main/stats";
import TopCustomers from "./components/main/topCustomers";
import WeeklyTasks from "./components/main/weeklyTasks";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardStats />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-[1200px] mx-auto">
        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <RevenueChart />
          <RetentionRate />
        </div>

        <div className="row-span-1 lg:row-span-2">
          <TopCustomers />
        </div>

        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <WeeklyTasks />
          <ScheduledMeetings />
        </div>
      </div>
    </DashboardLayout>
  );
}
