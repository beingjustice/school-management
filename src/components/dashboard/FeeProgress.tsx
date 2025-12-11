import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Collected", value: 78500, color: "hsl(var(--success))" },
  { name: "Pending", value: 15200, color: "hsl(var(--warning))" },
  { name: "Overdue", value: 6300, color: "hsl(var(--destructive))" },
];

const total = data.reduce((acc, item) => acc + item.value, 0);

export function FeeProgress() {
  return (
    <div className="glass rounded-2xl p-6 animate-slide-in-bottom" style={{ animationDelay: "350ms" }}>
      <h3 className="text-lg font-semibold text-foreground mb-6">Fee Collection</h3>
      <div className="flex items-center gap-8">
        <div className="h-40 w-40 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "12px",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold text-foreground">
              {Math.round((data[0].value / total) * 100)}%
            </span>
            <span className="text-xs text-muted-foreground">Collected</span>
          </div>
        </div>
        <div className="space-y-3">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <div>
                <p className="text-sm font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  ${item.value.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
