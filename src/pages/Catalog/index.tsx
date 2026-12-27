import { useEffect, useState } from "react";
import { getProducts } from "../../api/products";
import type { Product } from "../../api/types";
import ProductCard from "../../components/ProductCard";
import styles from "./Catalog.module.css";

export default function Catalog() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [activeCategory, setActiveCategory] = useState("Все");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getProducts()
            .then((items) => {
                setProducts(items);
                setCategories(["Все", ...new Set(items.map((item) => item.category))]);
            })
            .catch(() => setError("Не удалось загрузить товары."))
            .finally(() => setLoading(false));
    }, []);

    const visibleProducts =
        activeCategory === "Все"
            ? products
            : products.filter((product) => product.category === activeCategory);

    return (
        <main className={styles.page}>
            <p className={styles.eyebrow}>BLUSH BEAUTY</p>
            <h1>Каталог косметики</h1>
            <p className={styles.description}>
                Средства для ухода и красоты на каждый день.
            </p>

            <div className={styles.filters}>
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`${styles.filter} ${
                            activeCategory === category ? styles.active : ""
                        }`}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {loading && <p>Загружаем товары…</p>}
            {error && <p role="alert">{error}</p>}

            {!loading && !error && (
                <div className={styles.grid}>
                    {visibleProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </main>
    );
}