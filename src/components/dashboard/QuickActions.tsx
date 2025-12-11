import { UserPlus, GraduationCap, School, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

const actions = [
  { icon: UserPlus, label: "Add Student", variant: "default" as const },
  { icon: GraduationCap, label: "Add Teacher", variant: "secondary" as const },
  { icon: School, label: "Add Class", variant: "secondary" as const },
  { icon: Upload, label: "Upload CSV", variant: "outline" as const },
];

export function QuickActions() {
  return (
    <div className="flex flex-wrap gap-3 animate-slide-in-bottom" style={{ animationDelay: "200ms" }}>
      {actions.map((action, index) => (
        <Button
          key={action.label}
          variant={action.variant}
          className="rounded-full gap-2 animate-scale-in"
          style={{ animationDelay: `${250 + index * 50}ms` }}
        >
          <action.icon className="w-4 h-4" />
          {action.label}
        </Button>
      ))}
    </div>
  );
}
