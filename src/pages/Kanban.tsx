import { useState } from "react";
import { Plus, MoreHorizontal, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface KanbanCard {
  id: string;
  name: string;
  studentId: string;
  class: string;
  tags: string[];
}

interface KanbanColumn {
  id: string;
  title: string;
  color: string;
  cards: KanbanCard[];
}

const initialColumns: KanbanColumn[] = [
  {
    id: "new",
    title: "New",
    color: "bg-blue-500",
    cards: [
      { id: "1", name: "Emma Thompson", studentId: "STU-2024-001", class: "Grade 10A", tags: ["New Application"] },
      { id: "2", name: "James Wilson", studentId: "STU-2024-002", class: "Grade 9B", tags: ["Transfer"] },
    ],
  },
  {
    id: "review",
    title: "In Review",
    color: "bg-amber-500",
    cards: [
      { id: "3", name: "Sophie Davis", studentId: "STU-2024-003", class: "Grade 11A", tags: ["Documents Pending"] },
    ],
  },
  {
    id: "admitted",
    title: "Admitted",
    color: "bg-emerald-500",
    cards: [
      { id: "4", name: "Michael Brown", studentId: "STU-2024-004", class: "Grade 10B", tags: [] },
      { id: "5", name: "Olivia Martinez", studentId: "STU-2024-005", class: "Grade 12A", tags: ["Scholarship"] },
      { id: "6", name: "William Johnson", studentId: "STU-2024-006", class: "Grade 9A", tags: [] },
    ],
  },
  {
    id: "hold",
    title: "On Hold",
    color: "bg-orange-500",
    cards: [
      { id: "7", name: "Ava Anderson", studentId: "STU-2024-007", class: "Grade 10A", tags: ["Fees Pending"] },
    ],
  },
  {
    id: "inactive",
    title: "Inactive",
    color: "bg-slate-500",
    cards: [],
  },
];

export default function Kanban() {
  const [columns] = useState<KanbanColumn[]>(initialColumns);
  const [draggedCard, setDraggedCard] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-light text-foreground tracking-tight">All Students</h1>
          <p className="text-muted-foreground font-light mt-1">
            Drag and drop to manage student status workflows
          </p>
        </div>
        <Button className="rounded-xl gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all duration-300">
          <Plus className="w-4 h-4" />
          Add Student
        </Button>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-6 overflow-x-auto pb-6 animate-slide-in-bottom">
        {columns.map((column, colIndex) => (
          <div
            key={column.id}
            className="flex-shrink-0 w-72 animate-fade-in"
            style={{ animationDelay: `${colIndex * 100}ms` }}
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2">
                <div className={cn("w-2.5 h-2.5 rounded-full", column.color)} />
                <h3 className="font-medium text-foreground">{column.title}</h3>
                <span className="text-xs text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded-full">
                  {column.cards.length}
                </span>
              </div>
              <Button variant="ghost" size="sm" className="rounded-lg h-8 w-8 p-0">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* Column Content */}
            <div className="glass-subtle rounded-2xl p-3 min-h-[400px] space-y-3">
              {column.cards.map((card, cardIndex) => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => setDraggedCard(card.id)}
                  onDragEnd={() => setDraggedCard(null)}
                  className={cn(
                    "glass rounded-xl p-4 cursor-grab active:cursor-grabbing transition-all duration-200 animate-scale-in",
                    draggedCard === card.id && "opacity-50 scale-95",
                    "hover:shadow-lg hover:-translate-y-0.5"
                  )}
                  style={{ animationDelay: `${colIndex * 100 + cardIndex * 50}ms` }}
                >
                  <div className="flex items-start gap-2">
                    <GripVertical className="w-4 h-4 text-muted-foreground/50 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-foreground text-sm">{card.name}</p>
                          <p className="text-xs text-muted-foreground font-mono mt-0.5">{card.studentId}</p>
                        </div>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 rounded-md">
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">{card.class}</p>
                      {card.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {card.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {column.cards.length === 0 && (
                <div className="flex items-center justify-center h-32 text-sm text-muted-foreground font-light">
                  No students
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
