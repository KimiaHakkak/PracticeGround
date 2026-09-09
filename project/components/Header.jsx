import Link from "next/link";
import { products } from "../data/products";
import style from "./Header.module.css";
import Image from "next/image";

export default function Header(){

    return(
        <header className={style.header}>
            <Link className={style.logo} href="/"> MANA </Link>
            <nav>
                <div className={style.wrapper}>
                    <button className={style.navBtn}>
                        <Link href="/products"> Shop </Link>
                    </button>
                    <div className={style.panel}>
                        <div className={style.productGrid} >
                            {products.map((p) => {
                                const enterDelay = p.id * 0.2;
                                const exitDelay = (products.length - 1 -p.id) * 0.2;
                                return(
                                <figure className={style.product} key={p.id} style={{ '--enter-delay':`${enterDelay}`,
                                                                                      '--exit-delay':`${exitDelay}`}}>
                                    <div className={style.image}>
                                    <Image src={p.image} alt={p.title} style={{objectFit : "cover"}} fill sizes="20vw"/>
                                    </div>
                                    {console.log(p.title)}
                                    <a href={`/products/${p.slug}`}> {p.title} </a>

                                </figure>
                                )
                        })}
                        </div>
                        <br></br>
                        <Link href="/products" className={style.productsBtn}> All our products </Link>
                    </div>
                </div>
                    <Link className={style.navBtn} href="/products"> Learn </Link>
                    <Link className={style.navBtn} href="/products"> Subscription </Link>
                    <Link className={style.navBtn} href="/products"> Fr </Link>
                    <Link className={style.navBtn} href="/products"> Cart </Link>
                    <Link className={style.navBtn} href="/products"> Acc </Link>
            </nav>
            <div className={style.overlay} />
        </header>
    )
}