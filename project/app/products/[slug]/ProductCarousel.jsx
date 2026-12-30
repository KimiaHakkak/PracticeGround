"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./product.module.css";

export default function ProductCarousel({ title, images }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);

  function move(step) {
    setIndex((current) => (current + step + images.length) % images.length);
  }

  function handleKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function handleTouchEnd(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <section
      className={styles.carousel}
      aria-label={`${title} photos`}
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
    >
      <div
        className={styles.slides}
        onTouchStart={(event) => {
          touchStart.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchEnd={handleTouchEnd}
      >
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${title} — view ${i + 1}`}
            aria-hidden={i !== index}
            className={styles.photo}
            fill
            sizes="(max-width: 900px) 94vw, 46vw"
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>
      {images.length > 1 && (
        <>
          <button type="button" className={styles.previous} aria-label="Previous image" onClick={() => move(-1)}>
            <Image src="/i_arrow.svg" alt="" width={16} height={12} />
          </button>
          <button type="button" className={styles.next} aria-label="Next image" onClick={() => move(1)}>
            <Image src="/i_arrow.svg" alt="" width={16} height={12} />
          </button>
          <span className={styles.status} aria-live="polite" aria-atomic="true">
            Image {index + 1} of {images.length}
          </span>
        </>
      )}
    </section>
  );
}
