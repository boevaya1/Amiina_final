import { Link, NavLink } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import styles from "./Header.module.css";

export default function Header() {
    const isAuthenticated = useAppSelector(
        (state) => state.shop.isAuthenticated
    );

    const cartCount = useAppSelector((state) =>
        state.shop.cart.reduce((sum, item) => sum + item.quantity, 0)
    );

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logo}>
                blush<span>6</span>
            </Link>

            <nav className={styles.navigation} aria-label="Основная навигация">
                <NavLink to="/" end>
                    Главная
                </NavLink>
                <NavLink to="/catalog">Каталог</NavLink>
                <NavLink to="/favorites">Избранное</NavLink>
                <NavLink to="/cart">Корзина ({cartCount})</NavLink>

                {isAuthenticated ? (
                    <NavLink to="/profile">Профиль</NavLink>
                ) : (
                    <NavLink to="/login">Войти</NavLink>
                )}
            </nav>
        </header>
    );
}