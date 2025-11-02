import styles from "./styles/page.module.css";
import TodoInput from "@/app/_components/todoInput/TodoInput";
import TodoIList from "@/app/_components/todoList/TodoList";
import {TodoProvider} from "@/app/_context/Context";

export default function Page() {
    return (
        <TodoProvider>
            <div className={styles.container}>
                <h1 className={styles.title}>
                    To-Do List
                </h1>
                <TodoInput />
                <TodoIList />
            </div>
        </TodoProvider>
    )
}