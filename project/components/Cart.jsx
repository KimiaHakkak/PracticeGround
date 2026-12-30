"use client";

import { createContext, useContext, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Cart.module.css";

const CartContext = createContext(null);
export function useCart() {
  return useContext(CartContext);
}

export function formatPrice(cents) {
  return (cents / 100).toLocaleString("en-CA", { style: "currency", currency: "CAD" });
}

export function CartButton({ className }) {
  const { count, openCart } = useCart();
  return (
    <button className={className} onClick={openCart} aria-label={`Cart, ${count} items`} aria-haspopup="dialog">
      <Image src="/i_cart.svg" alt="" width={25} height={25} />
      {count > 0 && <span className={styles.badge}>{count}</span>}
    </button>
  );
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const dialog = useRef(null);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function openCart() {
    dialog.current.showModal();
  }

  function addItem(item) {
    setItems(current => {
      if (!current.some(row => row.id === item.id)) return [...current, item];
      return current.map(row => row.id === item.id
        ? { ...row, quantity: row.quantity + item.quantity }
        : row);
    });
    openCart();
  }

  function changeQuantity(id, change) {
    setItems(current => current.map(row => row.id === id
      ? { ...row, quantity: row.quantity + change }
      : row).filter(row => row.quantity > 0));
  }

  return (
    <CartContext.Provider value={{ addItem, count, openCart }}>
      {children}
      <dialog ref={dialog} className={styles.drawer} aria-labelledby="cart-title"
        onClick={event => {
          if (event.target === dialog.current) dialog.current.close();
        }}>
        <div className={styles.inner}>
          <div className={styles.row}>
            <h2 id="cart-title">Cart</h2>
            <button className={styles.close} aria-label="Close cart" onClick={() => dialog.current.close()}>×</button>
          </div>
          {items.length === 0 && <p>Your cart is empty.</p>}
          {items.map(item => (
            <article key={item.id} className={styles.item}>
              <Image src={item.image} alt="" width={74} height={88} />
              <div>
                <strong>{item.title}</strong>
                <div>{item.pack} · {item.delivery}</div>
                <div className={styles.row}>
                  <button aria-label={`Decrease ${item.title} quantity`} onClick={() => changeQuantity(item.id, -1)}>−</button>
                  {item.quantity}
                  <button aria-label={`Increase ${item.title} quantity`} onClick={() => changeQuantity(item.id, 1)}>+</button>
                  <button onClick={() => changeQuantity(item.id, -item.quantity)}>Remove</button>
                </div>
              </div>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </article>
          ))}
          <div className={styles.row} aria-live="polite">Subtotal <strong>{formatPrice(subtotal)}</strong></div>
          <button className={styles.continue} onClick={() => dialog.current.close()}>Continue shopping</button>
        </div>
      </dialog>
    </CartContext.Provider>
  );
}
