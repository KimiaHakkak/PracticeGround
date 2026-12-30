"use client";

import { useState } from "react";
import styles from "./AnnouncementBar.module.css";

export default function AnnouncementBar() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return (
    <div className={styles.bar}>
      <p>Free shipping on all purchases of $35 or more — Quebec and Ontario</p>
      <button type="button" aria-label="Close announcement" onClick={() => setClosed(true)}>
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 2l12 12M14 2 2 14" stroke="currentColor" />
        </svg>
      </button>
    </div>
  );
}
