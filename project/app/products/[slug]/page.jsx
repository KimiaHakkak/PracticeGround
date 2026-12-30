import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductCarousel from "./ProductCarousel";
import PurchasePanel from "./PurchasePanel";
import { BenefitList, BenefitCarousel } from "./Benefits";
import ProductFacts from "./ProductFacts";
import RecommendedProducts from "./RecommendedProducts";
import styles from "./product.module.css";

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();

  return (
    <main key={slug} className={styles.product} style={{ "--accent": product.color ?? "#ffd372" }}>
      <div className={styles.page}>
        <ProductCarousel title={product.title} images={product.gallery} />
        <PurchasePanel product={product}>
          <BenefitList names={product.benefits} />
        </PurchasePanel>
      </div>
      <div className={styles.information}>
        <ProductFacts product={product} />
        <BenefitCarousel names={product.benefits} />
      </div>
      <RecommendedProducts product={product} />
      <footer className={styles.footer}>
        <Link href="/">MANA Yerba Mate</Link>
        <Link href="/terms-of-use">Terms of use</Link>
        <Link href="/refund-policy">Refund policy</Link>
      </footer>
    </main>
  );
}
