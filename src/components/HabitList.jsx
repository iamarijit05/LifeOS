import { useState } from "react"
import {Plus, Trash2, Check} from "lucide-react"

function HabitList() {
    const [habits, setHabits] = useState([
        { id: 1, title: "Morning workout", completed: true },
        { id: 2, title: "Read 20 pages", completed: true },
        { id: 3, title: "Study programming", completed: false },
        { id: 4, title: "Drink enough water", completed: false },
        { id: 5, title: "Sleep on time", completed: false }
    ]);

    const [newHabit, setNewHabit] = useState("");

    const completedCount = habits.filter(
        habit => habit.completed
    ).length;

    const totalHabits = habits.length

    const progress = totalHabits ? (completedCount / habits.length) * 100 : 0;

    function toggleHabit(id) {
        setHabits(prevHabits => 
            prevHabits.map(habit =>
                habit.id === id ?
                {...habit, completed: !habit.completed}
                : habit
            )
        );
    }

    function addHabit() {
        if(!newHabit.trim()) return;

        const habit = {
            id: Date.now(),
            title: newHabit.trim(),
            completed: false
        };

        setHabits(prevHabits => [...prevHabits, habit])
        setNewHabit("");
    }

    function deleteHabit(id) {
        setHabits(prevHabits => 
            prevHabits.filter(habit => habit.id !== id)
        )
    }

    return (
        <div className="habit-card">
            <div className="habit-header">
                <div>
                    <h2>Today's Habits</h2>
                    <p>Build consistency everyday</p>
                </div>

                <span className="habit-count">
                    {completedCount}/{habits.length} completed
                </span>
            </div>

            <div className="progress-bar">
                <div 
                    className="progress-fill"
                    style={{width: `${progress}%`}}>
                </div>
            </div>

            <div className="habit-list">
                {habits.map(habit => (
                    <div className="habit-item" key={habit.id}>
                        <button
                            className={`habit-check ${habit.completed ? "checked": ""}`}
                            onClick={() => toggleHabit(habit.id)}
                            aria-label={`Mark ${habit.title} as ${habit.completed ? "incomplete" : "complete"}`}
                        >
                            {habit.completed && <Check size={15} />}
                        </button>

                        <span className={habit.completed ? "completed" : ""}>
                            {habit.title}
                        </span>

                        <button
                            className="delete-habit"
                            onClick={() => deleteHabit(habit.id)}
                            aria-label={`Delete ${habit.title}`}
                        >
                            <Trash2 size={16}/>
                        </button>
                    </div>
                ))}
            </div>

            <div className="add-habit">
                <input 
                    type="text"
                    placeholder="Add a new habit.."
                    value = {newHabit}
                    onChange={e => setNewHabit(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && addHabit()}
                />

                <button onClick={addHabit}>
                    <Plus size={18}/>
                    Add
                </button>
            </div>
        </div>
    );

}

export default HabitList;