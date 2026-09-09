'use client'
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import Slide from "./Slide";
import { products } from "../../data/products";     

export default function SlideRing({rotationSignal, onSlideChange}) {
    const RADIUS = 5;
    const angleStep = Math.PI / 2;

    const groupRef = useRef();
    const rotationY = useRef(0);
    const isAnimating = useRef(false);
    const currentIndex = useRef(0);
    
    useFrame(() => {
        if(groupRef) {
            groupRef.current.rotation.y = rotationY.current;
        }
    });
    rotationSignal.current = (direction) => {
        if (isAnimating.current) return;

        gsap.killTweensOf(rotationY);
        isAnimating.current = true;

        currentIndex.current = (currentIndex.current + direction + 4) % 4;
        if( onSlideChange){
            onSlideChange(products[currentIndex.current]);
            console.log(`current slide index: ${currentIndex.current}`)
        }

        gsap.to(rotationY, {
            current: rotationY.current + direction * angleStep,
            duration: 1,
            ease: "power2.out",
            onComplete: () => { isAnimating.current = false; }
        })
    } 

    const { viewport, camera } = useThree();
    const viewportAtRadius = viewport.getCurrentViewport(camera, [0, 0, RADIUS]);
    console.log(viewportAtRadius);
    const proportions = [viewportAtRadius.width, viewportAtRadius.height]
    return(
        <group ref={groupRef}>
            {products.map( (p, i) => {
                if(i != 4)
                    return(
                        <Slide key={p.id} 
                            id={i}
                            color={p.color}
                            proportions={proportions}
                            position={[Math.sin(Math.PI - i * angleStep)*RADIUS,0, Math.cos(Math.PI - i * angleStep)*RADIUS]}
                            rotation={[0,Math.PI -  i*angleStep, 0]} />)
                })
            }
        </group>
    )
}
