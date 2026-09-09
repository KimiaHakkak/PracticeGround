'use client'
import { motion } from "motion/react";
import { products } from "../data/products"
import styles from "../app/slider.module.css"


const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.1,
            delauClidren: 0.3,
            staggerDirection: 1
        }
    }
}
const card = {
    hidden: { opacity: 0, x: 0},
    show: (i) => ( { opacity:1, transition: { delay: i*0.3}} )
}
export default function Slider(){

    return(
        <motion.div className={styles.card}
                    initial={{ opacity : 0, y: 20 }}
                    whileInView = {{ opacity : 1, y: 0 }}
                    viewport = {{ once: true }}
                    transition = {{ duration: 0.3, ease:"easeOut"}}
                    variants={container}>
            { products.map( (p, i) =>
            <motion.article key ={p.id} variants={card}>
                <p> {p.title} </p>
            </motion.article>
             )}
        </motion.div>
    )
}