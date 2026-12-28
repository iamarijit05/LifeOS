
import { useState } from "react";
import { useHabits } from "../context/useHabits";
import { Trash2, Plus, Search } from "lucide-react";

function HabitList() {
    const { habits, addHabit, deleteHabit, toggleHabit } = useHabits();

    const [habitName, setHabitName] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [filter, setFilter] = useState("all");

    function handleAddHabit(e) {
        e.preventDefault();

        if (!habitName.trim()) return;

        addHabit(habitName.trim());
        setHabitName("");
    }

    const filteredHabits = habits.filter(habit => {
        const matchesSearch = habit.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesFilter =
            filter === "all" ||
            (filter === "completed" && habit.completed) ||
            (filter === "pending" && !habit.completed);

        return matchesSearch && matchesFilter;
    });

    const completedCount = habits.filter(
        habit => habit.completed
    ).length;

    const progress = habits.length === 0
        ? 0
        : Math.round((completedCount / habits.length) * 100);

    return (
        <div className="habit-card">
            <div className="habit-header">
                <div>
                    <h2>My Habits</h2>
                    <p>Build better habits every day.</p>
                </div>

                <span>{completedCount}/{habits.length} Completed</span>
            </div>

            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="habit-search">
                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search habits..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="habit-filters">
                {["all", "completed", "pending"].map(option => (
                    <button
                        key={option}
                        className={filter === option ? "active" : ""}
                        onClick={() => setFilter(option)}
                    >
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                    </button>
                ))}
            </div>

            <div className="habit-list">
                {filteredHabits.length === 0 ? (
                    <p className="empty-habits">
                        No habits found.
                    </p>
                ) : (
                    filteredHabits.map(habit => (
                        <div className="habit-item" key={habit.id}>
                            <div
                                className={`habit-check ${habit.completed ? "completed" : ""}`}
                                onClick={() => toggleHabit(habit.id)}
                            >
                                {habit.completed ? "✓" : ""}
                            </div>

                            <span className={habit.completed ? "completed-text" : ""}>
                                {habit.name}
                            </span>

                            <button
                                className="delete-habit"
                                onClick={() => deleteHabit(habit.id)}
                            >
                                <Trash2 size={17} />
                            </button>
                        </div>
                    ))
                )}
            </div>

            <form className="add-habit" onSubmit={handleAddHabit}>
                <input
                    type="text"
                    placeholder="Add a new habit..."
                    value={habitName}
                    onChange={e => setHabitName(e.target.value)}
                />

                <button type="submit">
                    <Plus size={18} />
                    Add
                </button>
            </form>
        </div>
    );
}

export default HabitList;
