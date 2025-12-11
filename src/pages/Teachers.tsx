import { Plus, Upload, Download, MoreHorizontal, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Teacher {
  id: string;
  name: string;
  teacherId: string;
  subjects: string[];
  classes: string[];
  status: "active" | "inactive" | "on-leave";
  email: string;
  phone: string;
}

const mockTeachers: Teacher[] = [
  {
    id: "1",
    name: "Dr. Sarah Mitchell",
    teacherId: "TCH-001",
    subjects: ["Mathematics", "Physics"],
    classes: ["Grade 10A", "Grade 11B"],
    status: "active",
    email: "sarah.m@school.edu",
    phone: "+1 234 567 100",
  },
  {
    id: "2",
    name: "Prof. John Williams",
    teacherId: "TCH-002",
    subjects: ["English", "Literature"],
    classes: ["Grade 9A", "Grade 10B"],
    status: "active",
    email: "john.w@school.edu",
    phone: "+1 234 567 101",
  },
  {
    id: "3",
    name: "Ms. Emily Chen",
    teacherId: "TCH-003",
    subjects: ["Biology", "Chemistry"],
    classes: ["Grade 11A", "Grade 12A"],
    status: "on-leave",
    email: "emily.c@school.edu",
    phone: "+1 234 567 102",
  },
  {
    id: "4",
    name: "Mr. David Kumar",
    teacherId: "TCH-004",
    subjects: ["Computer Science"],
    classes: ["Grade 10A", "Grade 11A", "Grade 12A"],
    status: "active",
    email: "david.k@school.edu",
    phone: "+1 234 567 103",
  },
  {
    id: "5",
    name: "Mrs. Lisa Anderson",
    teacherId: "TCH-005",
    subjects: ["History", "Geography"],
    classes: ["Grade 9B", "Grade 10A"],
    status: "active",
    email: "lisa.a@school.edu",
    phone: "+1 234 567 104",
  },
];

const statusStyles = {
  active: "status-active",
  inactive: "status-inactive",
  "on-leave": "status-pending",
};

export default function Teachers() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-light text-foreground tracking-tight">Teachers</h1>
          <p className="text-muted-foreground font-light mt-1">
            Manage faculty members and their assignments
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl gap-2">
            <Upload className="w-4 h-4" />
            Import
          </Button>
          <Button className="rounded-xl gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all duration-300">
            <Plus className="w-4 h-4" />
            Add Teacher
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-in-bottom">
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-foreground">{mockTeachers.length}</p>
          <p className="text-sm text-muted-foreground font-light">Total Teachers</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-success">
            {mockTeachers.filter((t) => t.status === "active").length}
          </p>
          <p className="text-sm text-muted-foreground font-light">Active</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-warning">
            {mockTeachers.filter((t) => t.status === "on-leave").length}
          </p>
          <p className="text-sm text-muted-foreground font-light">On Leave</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-accent">12</p>
          <p className="text-sm text-muted-foreground font-light">Subjects</p>
        </div>
      </div>

      {/* Teacher Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTeachers.map((teacher, index) => (
          <div
            key={teacher.id}
            className="glass rounded-2xl p-6 card-hover animate-slide-in-bottom"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-lg font-medium text-foreground">
                  {teacher.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{teacher.name}</h3>
                  <p className="text-sm text-muted-foreground font-mono">{teacher.teacherId}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="rounded-lg">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="glass-strong">
                  <DropdownMenuItem>View Profile</DropdownMenuItem>
                  <DropdownMenuItem>Edit Details</DropdownMenuItem>
                  <DropdownMenuItem>View Schedule</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Subjects</p>
                <div className="flex flex-wrap gap-2">
                  {teacher.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Classes</p>
                <p className="text-sm text-foreground font-light">{teacher.classes.join(", ")}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <span className={cn("status-chip capitalize", statusStyles[teacher.status])}>
                {teacher.status.replace("-", " ")}
              </span>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-secondary/80 transition-colors group">
                  <Mail className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                </button>
                <button className="p-2 rounded-lg hover:bg-secondary/80 transition-colors group">
                  <Phone className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
