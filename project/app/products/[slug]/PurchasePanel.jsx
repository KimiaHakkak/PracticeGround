"use client";

import { useState } from "react";
import { formatPrice, useCart } from "@/components/Cart";
import styles from "./product.module.css";

function packLabel(pack) {
  return `${pack.canCount} × ${pack.canSizeMl} ml`;
}

function deliveryLabel(plan) {
  if (!plan) return "One-time purchase";
  return plan.intervalCount === 1 ? `Every ${plan.interval}` : `Every ${plan.intervalCount} ${plan.interval}s`;
}

export default function PurchasePanel({ product, children }) {
  const { addItem } = useCart();
  const [packId, setPackId] = useState(product.packageOptions[0].id);
  const [planId, setPlanId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const pack = product.packageOptions.find(option => option.id === packId);
  const plans = product.subscriptionOptions.filter(option => option.packageId === packId);
  const plan = plans.find(option => option.id === planId);
  const price = plan ? pack.subscriptionPriceCents : pack.priceCents;

  function handleSubmit(event) {
    event.preventDefault();
    addItem({
      id: [product.slug, packId, planId].join("/"),
      title: product.title,
      image: product.image,
      pack: packLabel(pack),
      delivery: deliveryLabel(plan),
      price,
      quantity,
    });
  }

  return (
    <div className={styles.details}>
      <h1>{product.title}</h1>
      <div className={styles.meta}>
        <span aria-live="polite">{formatPrice(price)}</span>
        <span>Energizing Infusion</span>
      </div>
      <p>{product.description}</p>
      <form className={styles.purchase} onSubmit={handleSubmit}>
        <div className={styles.controls}>
          <select aria-label="Pack size" value={packId} onChange={event => {
            setPackId(event.target.value);
            setPlanId("");
          }}>
            {product.packageOptions.map(option => (
              <option key={option.id} value={option.id}>{packLabel(option)}</option>
            ))}
          </select>
          <div className={styles.quantity}>
            <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>−</button>
            <output aria-label="Quantity">{quantity}</output>
            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>
        {plans.length > 0 && (
          <select aria-label="Delivery frequency" value={planId} onChange={event => setPlanId(event.target.value)}>
            <option value="">One-time purchase</option>
            {plans.map(option => (
              <option key={option.id} value={option.id}>{deliveryLabel(option)} · Save {option.discountPercent}%</option>
            ))}
          </select>
        )}
        <button className={styles.add} disabled={!pack.inStock}>
          {pack.inStock ? "Add to cart" : "Sold out"}
          {pack.inStock && quantity > 1 && ` · ${formatPrice(price * quantity)}`}
        </button>
      </form>
      {children}
    </div>
  );
}
