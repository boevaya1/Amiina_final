import { Link } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import ProductCard from "../../components/ProductCard";
import styles from "./Favorites.module.css";

export default function Favorites() {
    const favorites = useAppSelector((state) => state.shop.favorites);

    return (
        <main className={styles.page}>
            <p className={styles.eyebrow}>ТВОЯ ПОДБОРКА</p>
            <h1>Избранное</h1>

            {favorites.length === 0 ? (
                <p>
                    Пока здесь пусто. <Link to="/catalog">Перейти в каталог</Link>
                </p>
            ) : (
                <div className={styles.grid}>
                    {favorites.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </main>
    );
}