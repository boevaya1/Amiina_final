import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
    changeCartQuantity,
    removeFromCart,
} from "../../store/store";
import styles from "./Cart.module.css";

export default function Cart() {
    const dispatch = useAppDispatch();
    const items = useAppSelector((state) => state.shop.cart);

    const total = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    return (
        <main className={styles.page}>
            <p className={styles.eyebrow}>BLUSH BEAUTY</p>
            <h1>Корзина</h1>

            {items.length === 0 ? (
                <p>
                    Корзина пока пустая. <Link to="/catalog">Перейти в каталог</Link>
                </p>
            ) : (
                <>
                    <div className={styles.items}>
                        {items.map(({ product, quantity }) => (
                            <article className={styles.item} key={product.id}>
                                <div>
                                    <h2>{product.name}</h2>
                                    <p>{product.price.toLocaleString("ru-RU")} ₽ за штуку</p>
                                </div>

                                <div className={styles.controls}>
                                    <button
                                        onClick={() =>
                                            dispatch(
                                                changeCartQuantity({
                                                    id: product.id,
                                                    quantity: quantity - 1,
                                                })
                                            )
                                        }
                                        aria-label={`Уменьшить количество: ${product.name}`}
                                    >
                                        −
                                    </button>
                                    <span>{quantity}</span>
                                    <button
                                        onClick={() =>
                                            dispatch(
                                                changeCartQuantity({
                                                    id: product.id,
                                                    quantity: quantity + 1,
                                                })
                                            )
                                        }
                                        aria-label={`Увеличить количество: ${product.name}`}
                                    >
                                        +
                                    </button>
                                </div>

                                <strong>
                                    {(product.price * quantity).toLocaleString("ru-RU")} ₽
                                </strong>

                                <button
                                    className={styles.remove}
                                    onClick={() => dispatch(removeFromCart(product.id))}
                                >
                                    Удалить
                                </button>
                            </article>
                        ))}
                    </div>

                    <p className={styles.total}>
                        Итого: {total.toLocaleString("ru-RU")} ₽
                    </p>
                </>
            )}
        </main>
    );
}