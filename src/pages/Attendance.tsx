import { Calendar, Check, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AttendanceRecord {
  id: string;
  name: string;
  studentId: string;
  status: "present" | "absent" | "late" | "excused";
}

const mockAttendance: AttendanceRecord[] = [
  { id: "1", name: "Emma Thompson", studentId: "STU-2024-001", status: "present" },
  { id: "2", name: "James Wilson", studentId: "STU-2024-002", status: "present" },
  { id: "3", name: "Sophie Davis", studentId: "STU-2024-003", status: "absent" },
  { id: "4", name: "Michael Brown", studentId: "STU-2024-004", status: "late" },
  { id: "5", name: "Olivia Martinez", studentId: "STU-2024-005", status: "present" },
  { id: "6", name: "William Johnson", studentId: "STU-2024-006", status: "excused" },
  { id: "7", name: "Ava Anderson", studentId: "STU-2024-007", status: "present" },
  { id: "8", name: "Ethan Taylor", studentId: "STU-2024-008", status: "present" },
];

const statusConfig = {
  present: { icon: Check, color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  absent: { icon: X, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
  late: { icon: Clock, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  excused: { icon: Calendar, color: "text-muted-foreground", bg: "bg-muted", border: "border-border" },
};

export default function Attendance() {
  const presentCount = mockAttendance.filter((a) => a.status === "present").length;
  const absentCount = mockAttendance.filter((a) => a.status === "absent").length;
  const lateCount = mockAttendance.filter((a) => a.status === "late").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-light text-foreground tracking-tight">Attendance</h1>
          <p className="text-muted-foreground font-light mt-1">
            Mark and track daily attendance
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl gap-2">
            <Calendar className="w-4 h-4" />
            Dec 11, 2024
          </Button>
          <Button className="rounded-xl gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all duration-300">
            Save Attendance
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-in-bottom">
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-foreground">{mockAttendance.length}</p>
          <p className="text-sm text-muted-foreground font-light">Total Students</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-success">{presentCount}</p>
          <p className="text-sm text-muted-foreground font-light">Present</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-destructive">{absentCount}</p>
          <p className="text-sm text-muted-foreground font-light">Absent</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-warning">{lateCount}</p>
          <p className="text-sm text-muted-foreground font-light">Late</p>
        </div>
      </div>

      {/* Class Selector */}
      <div className="flex gap-3 overflow-x-auto pb-2 animate-fade-in">
        {["Grade 9A", "Grade 9B", "Grade 10A", "Grade 10B", "Grade 11A"].map((grade, index) => (
          <button
            key={grade}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
              index === 2
                ? "bg-primary text-primary-foreground shadow-glow"
                : "glass hover:bg-secondary/80"
            )}
          >
            {grade}
          </button>
        ))}
      </div>

      {/* Attendance Grid */}
      <div className="glass rounded-2xl p-6 animate-slide-in-bottom" style={{ animationDelay: "100ms" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockAttendance.map((student, index) => {
            const config = statusConfig[student.status];
            const StatusIcon = config.icon;
            return (
              <div
                key={student.id}
                className={cn(
                  "glass-subtle rounded-xl p-4 border transition-all duration-200 cursor-pointer hover:shadow-lg animate-scale-in",
                  config.border
                )}
                style={{ animationDelay: `${150 + index * 30}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-sm font-medium text-foreground">
                    {student.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className={cn("p-2 rounded-lg", config.bg)}>
                    <StatusIcon className={cn("w-4 h-4", config.color)} />
                  </div>
                </div>
                <p className="font-medium text-foreground text-sm">{student.name}</p>
                <p className="text-xs text-muted-foreground font-mono">{student.studentId}</p>
                
                <div className="flex gap-2 mt-4">
                  {(["present", "absent", "late", "excused"] as const).map((status) => {
                    const cfg = statusConfig[status];
                    const Icon = cfg.icon;
                    return (
                      <button
                        key={status}
                        className={cn(
                          "flex-1 p-2 rounded-lg border transition-all duration-200",
                          student.status === status
                            ? `${cfg.bg} ${cfg.border}`
                            : "hover:bg-secondary/50 border-transparent"
                        )}
                      >
                        <Icon className={cn("w-4 h-4 mx-auto", student.status === status ? cfg.color : "text-muted-foreground")} />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
