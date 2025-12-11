import { useState } from "react";
import { Plus, Upload, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudentFilters } from "@/components/students/StudentFilters";
import { StudentTable, Student } from "@/components/students/StudentTable";

const mockStudents: Student[] = [
  {
    id: "1",
    name: "Emma Thompson",
    studentId: "STU-2024-001",
    class: "Grade 10",
    section: "A",
    status: "active",
    email: "emma.t@school.edu",
    phone: "+1 234 567 890",
    feeStatus: "paid",
  },
  {
    id: "2",
    name: "James Wilson",
    studentId: "STU-2024-002",
    class: "Grade 10",
    section: "B",
    status: "active",
    email: "james.w@school.edu",
    phone: "+1 234 567 891",
    feeStatus: "pending",
  },
  {
    id: "3",
    name: "Sophie Davis",
    studentId: "STU-2024-003",
    class: "Grade 11",
    section: "A",
    status: "active",
    email: "sophie.d@school.edu",
    phone: "+1 234 567 892",
    feeStatus: "paid",
  },
  {
    id: "4",
    name: "Michael Brown",
    studentId: "STU-2024-004",
    class: "Grade 9",
    section: "C",
    status: "pending",
    email: "michael.b@school.edu",
    phone: "+1 234 567 893",
    feeStatus: "overdue",
  },
  {
    id: "5",
    name: "Olivia Martinez",
    studentId: "STU-2024-005",
    class: "Grade 12",
    section: "A",
    status: "active",
    email: "olivia.m@school.edu",
    phone: "+1 234 567 894",
    feeStatus: "paid",
  },
  {
    id: "6",
    name: "William Johnson",
    studentId: "STU-2024-006",
    class: "Grade 11",
    section: "B",
    status: "inactive",
    email: "william.j@school.edu",
    phone: "+1 234 567 895",
    feeStatus: "pending",
  },
  {
    id: "7",
    name: "Ava Anderson",
    studentId: "STU-2024-007",
    class: "Grade 10",
    section: "A",
    status: "active",
    email: "ava.a@school.edu",
    phone: "+1 234 567 896",
    feeStatus: "paid",
  },
  {
    id: "8",
    name: "Ethan Taylor",
    studentId: "STU-2024-008",
    class: "Grade 9",
    section: "B",
    status: "active",
    email: "ethan.t@school.edu",
    phone: "+1 234 567 897",
    feeStatus: "paid",
  },
];

export default function Students() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = mockStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.class.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-light text-foreground tracking-tight">Students</h1>
          <p className="text-muted-foreground font-light mt-1">
            Manage and view all student records
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl gap-2">
            <Upload className="w-4 h-4" />
            Import
          </Button>
          <Button variant="outline" className="rounded-xl gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="rounded-xl gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all duration-300">
            <Plus className="w-4 h-4" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-in-bottom">
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-foreground">{mockStudents.length}</p>
          <p className="text-sm text-muted-foreground font-light">Total Students</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-success">
            {mockStudents.filter((s) => s.status === "active").length}
          </p>
          <p className="text-sm text-muted-foreground font-light">Active</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-warning">
            {mockStudents.filter((s) => s.feeStatus === "pending").length}
          </p>
          <p className="text-sm text-muted-foreground font-light">Fees Pending</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-destructive">
            {mockStudents.filter((s) => s.feeStatus === "overdue").length}
          </p>
          <p className="text-sm text-muted-foreground font-light">Fees Overdue</p>
        </div>
      </div>

      {/* Filters */}
      <StudentFilters searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Table */}
      <StudentTable students={filteredStudents} />
    </div>
  );
}
