import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

export default function NotFound() {
    return (
        <main className={styles.page}>
            <p className={styles.code}>404</p>
            <h1>Страница не найдена</h1>
            <p>Похоже, такой страницы в Blush нет.</p>
            <Link to="/">Вернуться на главную</Link>
        </main>
    );
}