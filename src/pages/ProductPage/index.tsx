import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../../api/products";
import type { Product } from "../../api/types";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleFavorite } from "../../store/store";
import cream from "../../assets/products/cream.jpg";
import skincare from "../../assets/products/skincare.jpg";
import lipstick from "../../assets/products/lipstick.jpg";
import beauty from "../../assets/products/beauty.jpg";
import styles from "./ProductPage.module.css";

const images: Record<number, string> = {
    1: cream,
    2: skincare,
    3: lipstick,
    4: beauty,
};

export default function ProductPage() {
    const { id } = useParams();
    const dispatch = useAppDispatch();
    const favorites = useAppSelector((state) => state.shop.favorites);
    const [product, setProduct] = useState<Product | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;

        getProduct(Number(id))
            .then(setProduct)
            .catch(() => setError("Не удалось загрузить товар."));
    }, [id]);

    if (error) return <main className={styles.page}>{error}</main>;
    if (!product) return <main className={styles.page}>Загружаем товар…</main>;

    const isFavorite = favorites.some((item) => item.id === product.id);

    return (
        <main className={styles.page}>
            <Link to="/catalog" className={styles.back}>
                ← Вернуться в каталог
            </Link>

            <section className={styles.product}>
                <img
                    className={styles.image}
                    src={images[product.id] ?? beauty}
                    alt={product.name}
                />

                <div className={styles.info}>
                    <span className={styles.category}>{product.category}</span>
                    <p className={styles.brand}>{product.brand}</p>
                    <h1>{product.name}</h1>
                    <p className={styles.description}>{product.description}</p>
                    <strong className={styles.price}>
                        {product.price.toLocaleString("ru-RU")} ₽
                    </strong>
                    <button
                        className={styles.favorite}
                        onClick={() => dispatch(toggleFavorite(product))}
                    >
                        {isFavorite ? "Убрать из избранного ♥" : "Добавить в избранное ♡"}
                    </button>
                </div>
            </section>
        </main>
    );
}