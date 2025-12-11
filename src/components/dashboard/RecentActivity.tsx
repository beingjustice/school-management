import { UserPlus, CreditCard, GraduationCap, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  {
    id: 1,
    type: "student_added",
    message: "New student enrolled",
    name: "Emma Thompson",
    time: "2 min ago",
    icon: UserPlus,
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    id: 2,
    type: "payment",
    message: "Fee payment received",
    name: "$1,250.00 - Grade 10",
    time: "15 min ago",
    icon: CreditCard,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    id: 3,
    type: "teacher_added",
    message: "New teacher joined",
    name: "Dr. James Wilson",
    time: "1 hour ago",
    icon: GraduationCap,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    id: 4,
    type: "class_created",
    message: "New class created",
    name: "Advanced Mathematics",
    time: "2 hours ago",
    icon: BookOpen,
    color: "text-warning",
    bg: "bg-warning/10",
  },
];

export function RecentActivity() {
  return (
    <div className="glass rounded-2xl p-6 animate-slide-in-bottom" style={{ animationDelay: "400ms" }}>
      <h3 className="text-lg font-semibold text-foreground mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className="flex items-start gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors duration-200 animate-fade-in"
            style={{ animationDelay: `${500 + index * 100}ms` }}
          >
            <div className={cn("p-2.5 rounded-xl", activity.bg)}>
              <activity.icon className={cn("w-4 h-4", activity.color)} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{activity.message}</p>
              <p className="text-sm text-muted-foreground font-light truncate">{activity.name}</p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
