import HabitList from "../components/HabitList";
import StatCard from "../components/StatCard";

import {
    Trophy,
    Repeat,
    Target,
    Clock
} from "lucide-react"
import WeeklyActivity from "../components/weeklyActivity";
import Pomodoro from "../components/Pomodoro";
import Stats from "../components/Stats";

function Dashboard() {
    return (
        <div className="dashboard">
            <div className="dashboard-heading">
                <div>
                    <h1>Your Dashboard</h1>
                    <p>Here is your Daily Progress Overview</p>
                </div>
            </div>

            <div className="stats-grid">
                <StatCard
                    title="Life Score"
                    value="82/100"
                    subtitle="Your overall progress"
                    icon={Trophy}
                />

                <StatCard
                title="Habits Completed"
                value="4/5"
                subtitle="Keep up the consistency!"
                icon={Repeat}
                />

                <StatCard
                title="Active Goals"
                value="3"
                subtitle="Goals currently in progress"
                icon={Target}
                />

                <StatCard
                title="Focus Time"
                value="2.5 hrs"
                subtitle="Total focus time today"
                icon={Clock}
                />
            </div>

            <HabitList/>
            <WeeklyActivity/>
            <Pomodoro/>
            <Stats/>
        </div>
    )
}

export default Dashboard;