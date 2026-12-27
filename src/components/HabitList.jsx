import { useState } from "react"
import {Plus, Trash2, Check} from "lucide-react"
import { useHabits } from "../context/useHabits";

function HabitList() {
    const { habits, addHabit: createHabit, deleteHabit, toggleHabit } = useHabits();
    const [newHabit, setNewHabit] = useState("");

    const completedCount = habits.filter(
        habit => habit.completed
    ).length;

    const totalHabits = habits.length

    const progress = totalHabits ? (completedCount / habits.length) * 100 : 0;

    function addHabit() {
        if(!newHabit.trim()) return;
        createHabit(newHabit.trim());
        setNewHabit("");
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
                            aria-label={`Mark ${habit.name} as ${habit.completed ? "incomplete" : "complete"}`}
                        >
                            {habit.completed && <Check size={15} />}
                        </button>

                        <span className={habit.completed ? "completed" : ""}>
                            {habit.name}
                        </span>

                        <button
                            className="delete-habit"
                            onClick={() => deleteHabit(habit.id)}
                            aria-label={`Delete ${habit.name}`}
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
