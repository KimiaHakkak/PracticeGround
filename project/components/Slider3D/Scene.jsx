'use client'
import * as THREE from "three";
import { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import SlideRing from "./SlideRing";
import { OrbitControls } from "@react-three/drei";
import style from "./Slider3D.module.css";
import Link from "next/link"
import { products } from "../../data/products";

export default function Scene(){
    const rotationSignal = useRef(() => {});
    const [currentSlide, setCurrentSlide] = useState(products[0]);
    return(
        <div className={style.container}>
            <Canvas camera={{
                fov: 60, position:[0, 0, 0]
            }} gl={{ toneMapping: THREE.NoToneMapping}}>
                <SlideRing rotationSignal={ rotationSignal } onSlideChange={setCurrentSlide}/>
            </Canvas>
            <div className={style.slideControls}>
                <button className={style.prevButton} onClick={() => rotationSignal.current(-1)}>
                    <img src="/i_arrow.svg"/>
                </button>
                <Link href={`products/${currentSlide.slug}`} style={{ backgroundColor:currentSlide.buttonColor}}> {currentSlide.title} </Link>
                <button className={style.nextButton} onClick={() => rotationSignal.current(1)}>  
                    <img src="/i_arrow.svg" />
                </button>
            </div>
        </div>
    )
}