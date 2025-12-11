import { Plus, Users, BookOpen, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ClassItem {
  id: string;
  name: string;
  sections: { name: string; students: number }[];
  subjects: number;
  schedule: string;
}

const mockClasses: ClassItem[] = [
  {
    id: "1",
    name: "Grade 9",
    sections: [
      { name: "A", students: 32 },
      { name: "B", students: 30 },
      { name: "C", students: 28 },
    ],
    subjects: 8,
    schedule: "Mon-Fri, 8:00 AM - 2:30 PM",
  },
  {
    id: "2",
    name: "Grade 10",
    sections: [
      { name: "A", students: 35 },
      { name: "B", students: 33 },
    ],
    subjects: 9,
    schedule: "Mon-Fri, 8:00 AM - 3:00 PM",
  },
  {
    id: "3",
    name: "Grade 11",
    sections: [
      { name: "A", students: 28 },
      { name: "B", students: 30 },
    ],
    subjects: 7,
    schedule: "Mon-Fri, 8:30 AM - 3:30 PM",
  },
  {
    id: "4",
    name: "Grade 12",
    sections: [
      { name: "A", students: 25 },
      { name: "B", students: 27 },
    ],
    subjects: 6,
    schedule: "Mon-Fri, 8:30 AM - 3:00 PM",
  },
];

export default function Classes() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-light text-foreground tracking-tight">Classes & Sections</h1>
          <p className="text-muted-foreground font-light mt-1">
            Organize and manage class structures
          </p>
        </div>
        <Button className="rounded-xl gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all duration-300">
          <Plus className="w-4 h-4" />
          Add Class
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-in-bottom">
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-foreground">{mockClasses.length}</p>
          <p className="text-sm text-muted-foreground font-light">Total Classes</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-primary">
            {mockClasses.reduce((acc, c) => acc + c.sections.length, 0)}
          </p>
          <p className="text-sm text-muted-foreground font-light">Total Sections</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-accent">
            {mockClasses.reduce((acc, c) => acc + c.sections.reduce((a, s) => a + s.students, 0), 0)}
          </p>
          <p className="text-sm text-muted-foreground font-light">Total Students</p>
        </div>
        <div className="glass-subtle rounded-xl p-4">
          <p className="text-2xl font-semibold text-success">30</p>
          <p className="text-sm text-muted-foreground font-light">Avg per Section</p>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockClasses.map((classItem, index) => (
          <div
            key={classItem.id}
            className="glass rounded-2xl p-6 card-hover animate-slide-in-bottom"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-foreground">{classItem.name}</h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {classItem.subjects} Subjects
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {classItem.schedule.split(",")[0]}
                  </span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg">
                Manage
              </Button>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Sections</p>
              <div className="grid grid-cols-3 gap-3">
                {classItem.sections.map((section) => (
                  <div
                    key={section.name}
                    className="glass-subtle rounded-xl p-4 text-center hover:shadow-lg transition-all duration-200 cursor-pointer"
                  >
                    <p className="text-lg font-semibold text-foreground">Section {section.name}</p>
                    <div className="flex items-center justify-center gap-1 mt-1 text-sm text-muted-foreground">
                      <Users className="w-3.5 h-3.5" />
                      {section.students}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
