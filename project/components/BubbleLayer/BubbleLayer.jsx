"use client"
import gsap from "gsap";
import styles from "./BubbleLayer.module.css";
import { useRef } from "react";

const ROW = 4;
const COL = 6;

export default function BubbleLayer() {
    const layerRef = useRef(null);
    const bubbles = Array.from({ length: ROW * COL }, (_, i) =>
    (<div className={styles.bubble} key={i}
        style={{ top: `${(Math.floor(i / COL) / (ROW - 1)) * 100}%`, left: `${(((i % COL) / COL) * 100) + 8}%`, }}></div>))

    return (
        <>
            <div className={styles.layer}>
            </div>
        </>
    )
}