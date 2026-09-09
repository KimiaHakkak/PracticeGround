'use client'
import dynamic from "next/dynamic"

const Scene = dynamic(() => import("./Scene"), {ssr: false});

export default function Slider3D() {
    return <Scene/>;
}