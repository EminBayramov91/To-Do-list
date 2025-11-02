import styles from "./todoItem.module.css";
import {Task, useTodo} from "@/app/_context/Context";

type Props = {
    task: Task;
}

export default function TodoItem({ task }: Props) {
    const { toggleTask, deleteTask } = useTodo();
    return (
        <li className={styles.item}>
            <label className={styles.label}>
                <input type="checkbox"
                       checked={task.completed}
                       onChange={() => toggleTask(task.id)}
                />
                <span className={task.completed ? styles.completed : ""}>
                    {task.text}
                </span>
            </label>
            <button
                type="button"
                onClick={() => deleteTask(task.id)}
                className={styles.delete}
            >
                ✖
            </button>
        </li>
    )
}