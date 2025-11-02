"use client"
import styles from "./todoInput.module.css";
import {useState} from "react";
import {useTodo} from "@/app/_context/Context";


export default function TodoInput() {
    const [text, setText] = useState("");
    const { addTask } = useTodo();

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!text.trim()) return;
        addTask(text);
        setText("");
    }
    return (
        <form onSubmit={handleSubmit} className={styles.inputContainer}>
            <input type="text"
                   value={text}
                   placeholder="Add a task"
                   onChange={event => setText(event.target.value)}
                   className={styles.input}
            />
            <button type="submit" className={styles.button}>Add</button>
        </form>
    )
}