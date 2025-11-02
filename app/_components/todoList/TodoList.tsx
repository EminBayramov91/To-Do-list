"use client"
import styles from "./todoList.module.css";
import TodoItem from "@/app/_components/todoItem/TodoItem";
import {useTodo} from "@/app/_context/Context";


export default function TodoIList() {
    const { tasks } = useTodo();
    if (tasks.length === 0) {
        return <p className={styles.empty}>No tasks yet 👀</p>;
    }
    return (
        <ul className={styles.list}>
            {tasks.map(task => (
                <TodoItem
                    key={task.id}
                    task={task}
                />
            ))}
        </ul>
    )
}