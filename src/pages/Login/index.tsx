import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getMe, login } from "../../api/products";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setUser } from "../../store/store";
import styles from "./Login.module.css";

interface LoginFormValues {
    email: string;
    password: string;
}

export default function Login() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const isAuthenticated = useAppSelector(
        (state) => state.shop.isAuthenticated
    );
    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        defaultValues: { email: "demo@blush.com", password: "" },
    });

    if (isAuthenticated) return <Navigate to="/profile" replace />;

    const onSubmit = async (values: LoginFormValues) => {
        setError("");

        try {
            const response = await login(values);
            localStorage.setItem("blush_token", response.access_token);

            const user = await getMe();
            dispatch(setUser(user));
            navigate("/profile");
        } catch {
            localStorage.removeItem("blush_token");
            setError("Неверный email или пароль.");
        }
    };

    return (
        <main className={styles.page}>
            <form className={styles.card} onSubmit={handleSubmit(onSubmit)}>
                <p className={styles.eyebrow}>BLUSH BEAUTY</p>
                <h1>Вход в аккаунт</h1>
                <p>Рады видеть тебя снова!</p>

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    {...register("email", {
                        required: "Укажи email",
                        pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Проверь адрес email",
                        },
                    })}
                />
                {errors.email && (
                    <p className={styles.error}>{errors.email.message}</p>
                )}

                <label htmlFor="password">Пароль</label>
                <input
                    id="password"
                    type="password"
                    {...register("password", {
                        required: "Укажи пароль",
                        minLength: { value: 6, message: "Минимум 6 символов" },
                    })}
                />
                {errors.password && (
                    <p className={styles.error}>{errors.password.message}</p>
                )}

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Входим..." : "Войти"}
                </button>
            </form>
        </main>
    );
}