"use client"

import {createContext, ReactNode, useContext, useState} from "react";

export type Task = {
    id: number;
    text: string;
    completed: boolean;
}

type TodoContextType = {
    tasks: Task[];
    addTask: (text: string) => void;
    toggleTask: (id: number) => void;
    deleteTask: (id: number) => void;
};

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: ReactNode}) {
    const [tasks, setTasks] = useState<Task[]>([]);

    const addTask = (text: string) => {
        const newTask: Task = {
            id: Date.now(),
            text: text,
            completed: false,
        };
        setTasks([...tasks, newTask]);
    };

    const toggleTask = (id: number) => {
        setTasks(prev => prev.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
    };

    const deleteTask = (id: number) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    return(
        <TodoContext.Provider value={{ tasks, addTask, toggleTask, deleteTask }}>
            {children}
        </TodoContext.Provider>
    );
}

export function useTodo() {
    const context = useContext(TodoContext);
    if (!context) {
        throw new Error("useTodo must be used within a TodoProvider");
    }
    return context
}