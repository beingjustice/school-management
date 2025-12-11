import { MoreHorizontal, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Student {
  id: string;
  name: string;
  studentId: string;
  class: string;
  section: string;
  status: "active" | "inactive" | "pending";
  email: string;
  phone: string;
  feeStatus: "paid" | "pending" | "overdue";
  avatar?: string;
}

interface StudentTableProps {
  students: Student[];
}

const statusStyles = {
  active: "status-active",
  inactive: "status-inactive",
  pending: "status-pending",
};

const feeStatusStyles = {
  paid: "status-active",
  pending: "status-pending",
  overdue: "status-overdue",
};

export function StudentTable({ students }: StudentTableProps) {
  return (
    <div className="glass rounded-2xl overflow-hidden animate-slide-in-bottom" style={{ animationDelay: "100ms" }}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Student
              </th>
              <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                ID
              </th>
              <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Class
              </th>
              <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Contact
              </th>
              <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Fees
              </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {students.map((student, index) => (
              <tr
                key={student.id}
                className="table-row animate-fade-in"
                style={{ animationDelay: `${150 + index * 50}ms` }}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-sm font-medium text-foreground">
                      {student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{student.name}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-muted-foreground font-mono">{student.studentId}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-foreground">
                    {student.class} - {student.section}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn("status-chip capitalize", statusStyles[student.status])}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-secondary/80 transition-colors group">
                      <Mail className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-secondary/80 transition-colors group">
                      <Phone className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn("status-chip capitalize", feeStatusStyles[student.feeStatus])}>
                    {student.feeStatus}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="rounded-lg">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="glass-strong">
                      <DropdownMenuItem>View Profile</DropdownMenuItem>
                      <DropdownMenuItem>Edit Details</DropdownMenuItem>
                      <DropdownMenuItem>View Fees</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">Archive</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
