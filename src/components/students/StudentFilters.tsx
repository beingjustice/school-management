import { Search, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface StudentFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function StudentFilters({ searchQuery, onSearchChange }: StudentFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between animate-fade-in">
      {/* Search */}
      <div className="relative flex-1 max-w-md w-full">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by name, ID, or class..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full input-glass pl-11 pr-4 py-2.5"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="rounded-xl gap-2">
              <Filter className="w-4 h-4" />
              Class
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="glass-strong">
            <DropdownMenuLabel className="text-xs text-muted-foreground">Filter by Class</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>All Classes</DropdownMenuItem>
            <DropdownMenuItem>Grade 9</DropdownMenuItem>
            <DropdownMenuItem>Grade 10</DropdownMenuItem>
            <DropdownMenuItem>Grade 11</DropdownMenuItem>
            <DropdownMenuItem>Grade 12</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="rounded-xl gap-2">
              Status
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="glass-strong">
            <DropdownMenuLabel className="text-xs text-muted-foreground">Filter by Status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>All Status</DropdownMenuItem>
            <DropdownMenuItem>Active</DropdownMenuItem>
            <DropdownMenuItem>Inactive</DropdownMenuItem>
            <DropdownMenuItem>Pending</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
