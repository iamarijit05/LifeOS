import { createContext, useEffect, useState } from "react";

export const HabitContext = createContext(null);

export function HabitProvider({children}) {
    const [habits, setHabits] = useState(() => {
        try {
            const savedHabits = localStorage.getItem("lifeos-habits");
            return savedHabits ? JSON.parse(savedHabits) : [
            { id: 1, name: "Morning workout", completed: true },
            { id: 2, name: "Read 20 pages", completed: true },
            { id: 3, name: "Study programming", completed: false },
            { id: 4, name: "Drink enough water", completed: false },
            { id: 5, name: "Sleep on time", completed: false }
            ];
        } catch {
            return [];
        }
    });

    useEffect(() => {
       localStorage.setItem("lifeos-habits", JSON.stringify(habits)) 
    }, [habits])

    function addHabit(name) {
        const newHabit = {
            id: Date.now(),
            name,
            completed: false
        };

        setHabits(prev => [...prev, newHabit]);
    }

    function deleteHabit(id) {
        setHabits(prev => prev.filter(habit => habit.id !== id));
    }

    function toggleHabit(id) {
        setHabits(prev => 
            prev.map(habit => 
                habit.id === id
                    ? {...habit, completed: !habit.completed} : habit
            )
        );
    }

    return (
        <HabitContext.Provider
        value = {{habits, addHabit, deleteHabit, toggleHabit}}>
            {children}
        </HabitContext.Provider>
    );
}

