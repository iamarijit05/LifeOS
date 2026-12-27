
import { useHabits } from "../context/useHabits";
import {
    Target,
    CheckCircle,
    Clock,
    TrendingUp
} from "lucide-react";

function Stats() {
    const { habits } = useHabits();

    const totalHabits = habits.length;

    const completedHabits = habits.filter(
        habit => habit.completed
    ).length;

    const pendingHabits = totalHabits - completedHabits;

    const completionRate = totalHabits === 0
        ? 0
        : Math.round((completedHabits / totalHabits) * 100);

    const stats = [
        {
            title: "Total Habits",
            value: totalHabits,
            icon: Target,
            color: "#818cf8"
        },
        {
            title: "Completed",
            value: completedHabits,
            icon: CheckCircle,
            color: "#34d399"
        },
        {
            title: "Pending",
            value: pendingHabits,
            icon: Clock,
            color: "#fbbf24"
        },
        {
            title: "Completion Rate",
            value: `${completionRate}%`,
            icon: TrendingUp,
            color: "#38bdf8"
        }
    ];

    return (
        <div className="stats-grid stats-summary">
            {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                    <div className="stat-card" key={index}>
                        <div className="stat-info">
                            <p>{stat.title}</p>
                            <h2>{stat.value}</h2>
                        </div>

                        <div
                            className="stat-icon"
                            style={{ color: stat.color }}
                        >
                            <Icon size={25} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Stats;
