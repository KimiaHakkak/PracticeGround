"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./product.module.css";

const benefits = {
  "No crash": {
    path: "M4 25C13 25 12 9 20 9S27 25 36 25",
    text: "MANA pairs cold-brewed yerba mate with sparkling water for a gentler alternative to coffee.",
  },
  "Natural caffeine": {
    path: "M17 5c-5 6 5 10 0 16s5 10 0 14 M8 5c-5 6 5 10 0 16s5 10 0 14 M26 5c-5 6 5 10 0 16s5 10 0 14",
    text: "The caffeine comes from organic yerba mate leaves. Each 355 ml can contains 120 mg.",
  },
  Antioxidants: {
    path: "M20 10C29 -4 43 14 30 20C44 29 26 43 20 30C11 44 -3 26 10 20C-4 11 14 -3 20 10Z",
    text: "Yerba mate leaves naturally contain antioxidants, including plant compounds called polyphenols.",
  },
  Vegan: {
    path: "M20 35C-1 28 11 11 20 4C29 11 41 28 20 35ZM20 35V22",
    text: "The infusion is plant-based, from the yerba mate leaves to the organic cane sugar.",
  },
};

function BenefitIcon({ name }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor"
      strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={benefits[name].path} />
    </svg>
  );
}

export function BenefitList({ names }) {
  return (
    <ul className={styles.icons}>
      {names.map(name => <li key={name}><BenefitIcon name={name} />{name}</li>)}
    </ul>
  );
}

export function BenefitCarousel({ names }) {
  const [index, setIndex] = useState(0);
  const name = names[index];
  function move(step) {
    setIndex(current => (current + step + names.length) % names.length);
  }

  return (
    <section className={styles.benefits} aria-label="Product benefits">
      <button aria-label="Previous benefit" onClick={() => move(-1)}>
        <Image src="/i_arrow.svg" width={16} height={12} alt="" />
      </button>
      <div className={styles.benefitCard} aria-live="polite">
        <h2>{name}</h2>
        <p>{benefits[name].text}</p>
        <BenefitIcon name={name} />
      </div>
      <button aria-label="Next benefit" onClick={() => move(1)}>
        <Image src="/i_arrow.svg" width={16} height={12} alt="" />
      </button>
    </section>
  );
}
