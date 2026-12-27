import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import styles from "./PrivateRoute.module.css";

export default function PrivateRoute() {
    const isAuthenticated = useAppSelector(
        (state) => state.shop.isAuthenticated
    );

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return (
        <div className={styles.route}>
            <Outlet />
        </div>
    );
}