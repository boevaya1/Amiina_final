import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../../api/products";
import beauty from "../../assets/products/beauty.jpg";
import styles from "./Home.module.css";

export default function Home() {
    const [categories, setCategories] = useState<string[]>([]);

    useEffect(() => {
        getCategories().then(setCategories).catch(() => setCategories([]));
    }, []);

    return (
        <main className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.copy}>
                    <p className={styles.eyebrow}>BLUSH BEAUTY</p>
                    <h1>Красота начинается с заботы о себе</h1>
                    <p>
                        Любимые средства для ухода и макияжа — собрали в одном месте.
                    </p>
                    <Link className={styles.button} to="/catalog">
                        Смотреть каталог
                    </Link>
                </div>
                <img className={styles.image} src={beauty} alt="Средства Blush" />
            </section>

            <section className={styles.categories}>
                <h2>Выбери своё</h2>
                <div className={styles.categoryList}>
                    {categories.map((category) => (
                        <Link key={category} to="/catalog" className={styles.category}>
                            {category}
                            <span aria-hidden="true">→</span>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}