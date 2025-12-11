import { Plus, Users, FolderOpen, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ListItem {
  id: string;
  name: string;
  description: string;
  type: "students" | "teachers" | "classes";
  count: number;
  createdAt: string;
}

const mockLists: ListItem[] = [
  { id: "1", name: "Scholarship Students", description: "Students receiving financial aid", type: "students", count: 45, createdAt: "2024-01-10" },
  { id: "2", name: "Bus Route A", description: "Students using school bus route A", type: "students", count: 32, createdAt: "2024-01-08" },
  { id: "3", name: "Top Performers Q1", description: "Academic top performers this quarter", type: "students", count: 28, createdAt: "2024-01-15" },
  { id: "4", name: "Science Department", description: "All science teachers", type: "teachers", count: 12, createdAt: "2024-01-05" },
  { id: "5", name: "Fees Pending", description: "Students with outstanding fees", type: "students", count: 18, createdAt: "2024-01-12" },
  { id: "6", name: "Sports Team", description: "Students in sports activities", type: "students", count: 56, createdAt: "2024-01-14" },
];

const typeColors = {
  students: "from-primary to-primary/60",
  teachers: "from-accent to-accent/60",
  classes: "from-success to-success/60",
};

export default function Lists() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-light text-foreground tracking-tight">Lists</h1>
          <p className="text-muted-foreground font-light mt-1">
            Create and manage custom collections
          </p>
        </div>
        <Button className="rounded-xl gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all duration-300">
          <Plus className="w-4 h-4" />
          Create List
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-in-bottom">
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-foreground">{mockLists.length}</p>
          <p className="text-sm text-muted-foreground font-light">Total Lists</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-primary">
            {mockLists.filter((l) => l.type === "students").length}
          </p>
          <p className="text-sm text-muted-foreground font-light">Student Lists</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-accent">
            {mockLists.filter((l) => l.type === "teachers").length}
          </p>
          <p className="text-sm text-muted-foreground font-light">Teacher Lists</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-foreground">
            {mockLists.reduce((acc, l) => acc + l.count, 0)}
          </p>
          <p className="text-sm text-muted-foreground font-light">Total Items</p>
        </div>
      </div>

      {/* Lists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockLists.map((list, index) => (
          <div
            key={list.id}
            className="glass rounded-2xl p-6 card-hover cursor-pointer animate-slide-in-bottom"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${typeColors[list.type]} bg-opacity-10`}>
                <FolderOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <Button variant="ghost" size="sm" className="rounded-lg">
                <Download className="w-4 h-4" />
              </Button>
            </div>

            <h3 className="font-medium text-foreground text-lg mb-1">{list.name}</h3>
            <p className="text-sm text-muted-foreground font-light mb-4">{list.description}</p>

            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{list.count} items</span>
              </div>
              <span className="text-xs text-muted-foreground capitalize px-2 py-1 rounded-full bg-secondary/80">
                {list.type}
              </span>
            </div>
          </div>
        ))}

        {/* Add New List Card */}
        <div
          className="glass-subtle rounded-2xl p-6 border-2 border-dashed border-border/50 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 min-h-[200px] animate-slide-in-bottom"
          style={{ animationDelay: `${mockLists.length * 50}ms` }}
        >
          <div className="p-3 rounded-xl bg-secondary/80 mb-3">
            <Plus className="w-5 h-5 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium text-muted-foreground">Create New List</p>
        </div>
      </div>
    </div>
  );
}
