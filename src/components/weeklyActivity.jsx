
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function WeeklyActivity() {

  const data = [
    { day: "Mon", hours: 2 },
    { day: "Tue", hours: 3.5 },
    { day: "Wed", hours: 1.5 },
    { day: "Thu", hours: 4 },
    { day: "Fri", hours: 2.5 },
    { day: "Sat", hours: 5 },
    { day: "Sun", hours: 3 }
  ];

  return (
    <div className="activity-card">

      <div className="activity-header">
        <div>
          <h2>Weekly Activity</h2>
          <p>Your focus hours throughout the week</p>
        </div>

        <span>This Week</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              unit="h"
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "8px",
                color: "#fff"
              }}
              formatter={(value) => [`${value} hours`, "Focus"]}
            />

            <Bar
              dataKey="hours"
              fill="#818cf8"
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            />

          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default WeeklyActivity;
