import { Users, GraduationCap, School, CreditCard, Calendar, TrendingUp } from "lucide-react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { FeeProgress } from "@/components/dashboard/FeeProgress";

const metrics = [
  { title: "Total Students", value: "1,247", change: 12, icon: <Users className="w-5 h-5" /> },
  { title: "Total Teachers", value: "86", change: 5, icon: <GraduationCap className="w-5 h-5" /> },
  { title: "Active Classes", value: "42", change: 0, icon: <School className="w-5 h-5" /> },
  { title: "Fees Collected", value: "$78.5K", change: 8, icon: <CreditCard className="w-5 h-5" /> },
  { title: "Attendance Rate", value: "94.2%", change: -2, icon: <Calendar className="w-5 h-5" /> },
  { title: "Growth Rate", value: "15.3%", change: 15, icon: <TrendingUp className="w-5 h-5" /> },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-light text-foreground tracking-tight">
          Welcome back, <span className="font-semibold">Admin</span>
        </h1>
        <p className="text-muted-foreground font-light mt-1">
          Here's what's happening at your school today.
        </p>
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            icon={metric.icon}
            delay={index * 50}
          />
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceChart />
        <FeeProgress />
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
}
