import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import styles from "./product.module.css";

export default function RecommendedProducts({ product }) {
  const others = products.filter(item => item.slug !== product.slug);
  return (
    <section className={styles.recommendations}>
      <div className={styles.heading}>
        <h2>{product.includedSlugs ? "Inside the box" : "Recommended products"}</h2>
        <Link href="/products">See all products ↗</Link>
      </div>
      <div className={styles.cards}>
        {others.map(item => (
          <Link key={item.slug} href={`/products/${item.slug}`} className={styles.card}>
            <Image src={item.image} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" />
            <Image src={item.hoverImage} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" />
            <span>{item.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
