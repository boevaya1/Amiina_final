import { Link } from "react-router-dom";
import type { Product } from "../../api/types";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart, toggleFavorite } from "../../store/store";
import cream from "../../assets/products/cream.jpg";
import skincare from "../../assets/products/skincare.jpg";
import lipstick from "../../assets/products/lipstick.jpg";
import beauty from "../../assets/products/beauty.jpg";
import styles from "./ProductCard.module.css";

const images: Record<number, string> = {
    1: cream,
    2: skincare,
    3: lipstick,
    4: beauty,
};

export default function ProductCard({ product }: { product: Product }) {
    const dispatch = useAppDispatch();
    const isFavorite = useAppSelector((state) =>
        state.shop.favorites.some((item) => item.id === product.id)
    );

    return (
        <article className={styles.card}>
            <div className={styles.imageWrap}>
                <img src={images[product.id] ?? beauty} alt={product.name} />
                <button
                    className={styles.favorite}
                    onClick={() => dispatch(toggleFavorite(product))}
                    aria-label={isFavorite ? "Убрать из избранного" : "В избранное"}
                >
                    {isFavorite ? "♥" : "♡"}
                </button>
            </div>

            <div className={styles.content}>
                <span className={styles.category}>{product.category}</span>
                <h2>{product.name}</h2>
                <p className={styles.description}>{product.description}</p>
                <strong>{product.price.toLocaleString("ru-RU")} ₽</strong>
                <Link className={styles.details} to={`/product/${product.id}`}>
                    Подробнее
                </Link>
                <button
                    className={styles.addButton}
                    onClick={() => dispatch(addToCart(product))}
                >
                    В корзину
                </button>
            </div>
        </article>
    );
}