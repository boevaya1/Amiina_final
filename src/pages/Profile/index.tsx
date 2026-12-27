
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMe } from "../../api/products";
import type { User } from "../../api/types";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout, setUser } from "../../store/store";
import styles from "./Profile.module.css";

export default function Profile() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.shop.user);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getMe()
            .then((data: User) => dispatch(setUser(data)))
            .catch(() => {
                dispatch(logout());
                setError("Сессия завершена. Войди снова.");
            })
            .finally(() => setLoading(false));
    }, [dispatch]);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    if (loading) {
        return <main className={styles.page}>Загружаем профиль…</main>;
    }

    return (
        <main className={styles.page}>
            <section className={styles.card}>
                <p className={styles.eyebrow}>BLUSH BEAUTY</p>
                <h1>Личный кабинет</h1>

                {error ? (
                    <p className={styles.error}>{error}</p>
                ) : (
                    <>
                        <h2>Привет, {user?.name}!</h2>
                        <p>Email: {user?.email}</p>
                        <button onClick={handleLogout}>Выйти из аккаунта</button>
                    </>
                )}
            </section>
        </main>
    );
}
