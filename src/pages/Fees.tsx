import { CreditCard, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FeeRecord {
  id: string;
  student: string;
  studentId: string;
  class: string;
  total: number;
  paid: number;
  due: number;
  status: "paid" | "partial" | "pending" | "overdue";
  dueDate: string;
}

const mockFees: FeeRecord[] = [
  { id: "1", student: "Emma Thompson", studentId: "STU-2024-001", class: "Grade 10A", total: 2500, paid: 2500, due: 0, status: "paid", dueDate: "2024-01-15" },
  { id: "2", student: "James Wilson", studentId: "STU-2024-002", class: "Grade 9B", total: 2300, paid: 1500, due: 800, status: "partial", dueDate: "2024-01-20" },
  { id: "3", student: "Sophie Davis", studentId: "STU-2024-003", class: "Grade 11A", total: 2700, paid: 0, due: 2700, status: "pending", dueDate: "2024-01-25" },
  { id: "4", student: "Michael Brown", studentId: "STU-2024-004", class: "Grade 10B", total: 2500, paid: 0, due: 2500, status: "overdue", dueDate: "2024-01-10" },
  { id: "5", student: "Olivia Martinez", studentId: "STU-2024-005", class: "Grade 12A", total: 3000, paid: 3000, due: 0, status: "paid", dueDate: "2024-01-15" },
];

const statusStyles = {
  paid: { class: "status-active", icon: CheckCircle },
  partial: { class: "status-pending", icon: TrendingUp },
  pending: { class: "status-pending", icon: AlertCircle },
  overdue: { class: "status-overdue", icon: AlertCircle },
};

export default function Fees() {
  const totalCollected = mockFees.reduce((acc, f) => acc + f.paid, 0);
  const totalPending = mockFees.reduce((acc, f) => acc + f.due, 0);
  const totalOverdue = mockFees.filter((f) => f.status === "overdue").reduce((acc, f) => acc + f.due, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-light text-foreground tracking-tight">Fee Management</h1>
          <p className="text-muted-foreground font-light mt-1">
            Track and manage student fee payments
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl">
            Fee Structures
          </Button>
          <Button className="rounded-xl gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all duration-300">
            <CreditCard className="w-4 h-4" />
            Record Payment
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass rounded-2xl p-6 animate-slide-in-bottom">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-success/10">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <span className="text-sm text-muted-foreground font-light">Collected</span>
          </div>
          <p className="text-2xl font-semibold text-foreground">${totalCollected.toLocaleString()}</p>
        </div>
        <div className="glass rounded-2xl p-6 animate-slide-in-bottom" style={{ animationDelay: "50ms" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-warning/10">
              <TrendingUp className="w-5 h-5 text-warning" />
            </div>
            <span className="text-sm text-muted-foreground font-light">Pending</span>
          </div>
          <p className="text-2xl font-semibold text-foreground">${totalPending.toLocaleString()}</p>
        </div>
        <div className="glass rounded-2xl p-6 animate-slide-in-bottom" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-destructive/10">
              <AlertCircle className="w-5 h-5 text-destructive" />
            </div>
            <span className="text-sm text-muted-foreground font-light">Overdue</span>
          </div>
          <p className="text-2xl font-semibold text-foreground">${totalOverdue.toLocaleString()}</p>
        </div>
        <div className="glass rounded-2xl p-6 animate-slide-in-bottom" style={{ animationDelay: "150ms" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <CreditCard className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground font-light">Collection Rate</span>
          </div>
          <p className="text-2xl font-semibold text-foreground">
            {Math.round((totalCollected / (totalCollected + totalPending)) * 100)}%
          </p>
        </div>
      </div>

      {/* Fee Records Table */}
      <div className="glass rounded-2xl overflow-hidden animate-slide-in-bottom" style={{ animationDelay: "200ms" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Student
                </th>
                <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Class
                </th>
                <th className="text-right px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Total
                </th>
                <th className="text-right px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Paid
                </th>
                <th className="text-right px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Due
                </th>
                <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {mockFees.map((fee, index) => {
                const StatusIcon = statusStyles[fee.status].icon;
                return (
                  <tr
                    key={fee.id}
                    className="table-row animate-fade-in"
                    style={{ animationDelay: `${250 + index * 50}ms` }}
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-foreground">{fee.student}</p>
                        <p className="text-xs text-muted-foreground font-mono">{fee.studentId}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">{fee.class}</td>
                    <td className="px-6 py-4 text-sm text-foreground text-right font-medium">
                      ${fee.total.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-success text-right">
                      ${fee.paid.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-right">
                      <span className={cn(fee.due > 0 ? "text-destructive" : "text-muted-foreground")}>
                        ${fee.due.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn("status-chip capitalize flex items-center gap-1.5 w-fit", statusStyles[fee.status].class)}>
                        <StatusIcon className="w-3 h-3" />
                        {fee.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{fee.dueDate}</td>
                    <td className="px-6 py-4">
                      <Button variant="outline" size="sm" className="rounded-lg">
                        View
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
