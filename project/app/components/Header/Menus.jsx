import { french, products, shop, storefront, subscription, topics } from "./navigation";
import { ProductArt, TopicArt } from "./Artwork";
import styles from "./Header.module.css";

function Cards({ category }) {
  const isShop = category === "shop";
  return (
    <div className={styles.grid} data-category={category}>
      {(isShop ? products : topics).map(({ slug, title, tone, art }) => (
        <a key={slug} href={storefront + (isShop ? "/products/" : "/pages/") + slug}>
          {isShop ? <ProductArt tone={tone} /> : <TopicArt art={art} />}
          <span>{title}</span>
        </a>
      ))}
    </div>
  );
}

export function DesktopMenu({ category }) {
  return (
    <div className={styles.desktopPanel}>
      <Cards category={category} />
      {category === "shop" && <a className={styles.all} href={shop}>All our products</a>}
    </div>
  );
}

function SocialLinks() {
  return (
    <div className={styles.social}>
      <a href={french} lang="fr">Français</a>
      <a href="https://www.facebook.com/manayerbamate/" aria-label="Facebook">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M13 30V18H9v-5h4V9q0-7 7-7h4v5h-3q-3 0-3 3v3h6l-1 5h-5v12Z" />
        </svg>
      </a>
      <a href="https://www.linkedin.com/company/mana-yerba-mate/" aria-label="LinkedIn">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="5" cy="5" r="3" /><path d="M2 11h6v19H2zM12 11h6v2q11-8 12 6v11h-6V19q-2-6-6 0v11h-6Z" />
        </svg>
      </a>
      <a href="https://www.instagram.com/manayerbamate/" aria-label="Instagram">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" />
          <circle cx="16" cy="16" r="6" /><circle cx="24" cy="8" r="1.5" />
        </svg>
      </a>
    </div>
  );
}

export function MobileMenu() {
  return (
    <nav className={styles.mobilePanel} aria-label="Mobile navigation">
      <a href={shop}>Shop</a>
      <details>
        <summary>Flavours</summary>
        <Cards category="shop" />
      </details>
      <a href={subscription}>Subscription</a>
      {topics.map(({title, slug}) => (
        <a key={slug} href={storefront + "/pages/" + slug}>{title}</a>
      ))}
      <SocialLinks />
    </nav>
  );
}
