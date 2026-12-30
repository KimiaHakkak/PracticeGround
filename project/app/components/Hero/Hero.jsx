
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section
      className={styles.hero}
      aria-label="Featured Grapefruit flavor"
    >
      {/* Layer 1: Cartoon characters */}
      <div
        className={styles.characters}
        aria-hidden="true"
      >
        <Image
          src="/images/hero/grapefruit-characters.png"
          alt=""
          fill
          sizes="(max-width: 768px) 130vw, 900px"
          className={styles.charactersImage}
        />
      </div>

      {/* Layer 2: Right-side illustration */}
      <Image
        src="/images/hero/woman.svg"
        alt=""
        width={440}
        height={520}
        className={styles.woman}
        aria-hidden="true"
      />

      {/* Layer 3: Grapefruit can */}
      <div className={styles.canStage}>
        <Image
          src="/images/hero/grapefruit-product.jpg"
          alt="Mana Grapefruit Yerba Mate can"
          width={710}
          height={840}
          priority
          className={styles.canImage}
        />
      </div>

      {/* Layer 4: Flavor link */}
      <div className={styles.controls}>
        <a
          href="https://en.manayerbamate.com/en/products/pamplemousse"
          className={styles.flavorButton}
        >
          Grapefruit
        </a>
      </div>
    </section>
  );
}
