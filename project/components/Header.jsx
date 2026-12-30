'use client'
import { CartButton } from "./Cart";
import Link from "next/link";
import { products } from "../data/products";
import style from "./Header.module.css";
import Image from "next/image";
import { useState } from "react"

function MenuCard({ href, image, title, sizes = "20vw" }) {
    return (
        <Link href={href} className={style.cardLink}>
            <div className={style.image}>
                <Image src={image} alt="" style={{ objectFit: "cover" }} fill sizes={sizes} />
            </div>
            {title}
        </Link>
    );
}

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className={style.header}>
            <Link className={style.logo} href="/"> MANA </Link>
            <nav>
                <div className={style.wrapper}>
                    <Link className={`${style.navBtn} ${style.hidden}`} href="/products"> Shop </Link>
                    <div className={style.panel}>
                        <div className={style.panelGrid} style={{ '--repeat': 5 }} >
                            {products.map((p) => {
                                const enterDelay = p.id * 0.05 + 0.2;
                                const exitDelay = (products.length - 1 - p.id) * 0.05 + 0.2;
                                return (
                                    <figure className={style.gridItem} key={p.id} style={{
                                        '--enter-delay': `${enterDelay}s`,
                                        '--exit-delay': `${exitDelay}s`
                                    }}>
                                        <MenuCard href={`/products/${p.slug}`} image={p.image} title={p.title} />
                                    </figure>
                                )
                            })}
                        </div>
                        <br></br>
                        <Link href="/products" className={style.productsBtn}> All our products </Link>
                    </div>
                </div>
                <div className={style.wrapper}>
                    <Link className={`${style.navBtn} ${style.hidden}`} href="/products"> Learn </Link>
                    <div className={style.panel}>
                        <div className={style.panelGrid} style={{ '--repeat': 4 }}>
                            <figure className={style.gridItem} style={{ '--enter-delay': '0.2s', '--exit-delay': '0.35s' }}>
                                <MenuCard href="/contact" image="/contact.png" title="contact" />
                            </figure>
                            <figure className={style.gridItem} style={{ '--enter-delay': '0.25s', '--exit-delay': '0.30s' }}>
                                <MenuCard href="/points-of-sale" image="/location.png" title="points of sale" />
                            </figure>
                            <figure className={style.gridItem} style={{ '--enter-delay': '0.3s', '--exit-delay': '0.25s' }}>
                                <MenuCard href="/yerbamate" image="/yerbamate.png" title="yerba mate" />
                            </figure>
                            <figure className={style.gridItem} style={{ '--enter-delay': '0.35s', '--exit-delay': '0.2s' }}>
                                <MenuCard href="/faq" image="/faq.png" title="FAQ" />
                            </figure>

                        </div>
                    </div>
                </div>
                <Link className={`${style.navBtn} ${style.hidden}`} href="/subscription"> Subscription </Link>
                <Link className={`${style.navBtn} ${style.hidden}`} href="/products"> Fr </Link>
                <Link className={`${style.navBtn} ${style.iconBtn}`} href="/profile">
                    <Image src="/i_profile.svg" alt="Profile" width={26} height={26} />
                </Link>
                <CartButton className={`${style.navBtn} ${style.iconBtn}`} />
                <div className={style.wrapper}>
                    <button className={style.navBtn} id={style.menuBtn}>
                        <svg className={style.svgBurger} width="29" height="11" viewBox="0 0 28 11" fill="none">
                            <rect x="1" y="1" width="26" height="1" rx="0.5" fill="#0E0E0E" stroke="#0E0E0E" strokeWidth="0.55"></rect>
                            <rect x="1" y="9" width="26" height="1" rx="0.5" fill="#0E0E0E" stroke="#0E0E0E" strokeWidth="0.55"></rect>
                        </svg>
                    </button>
                    <div className={style.panel}>
                        <Link href="/products"> Shop </Link>
                        <hr />
                        <button className={style.collapseBtn} onClick={() => setIsOpen(!isOpen)}>
                            <span> Flavours </span>
                            <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.895752" y="9.10416" width="18.2083" height="0.791665" rx="0.395833" fill="#0E0E0E" stroke="#0E0E0E" strokeWidth="0.5"></rect>
                                <rect className="barrePlus off" x="10.396" y="0.395874" width="18.2083" height="0.791665" rx="0.395833" transform="rotate(90 10.396 0.395874)" fill="#0E0E0E" stroke="#0E0E0E" strokeWidth="0.5"></rect>
                            </svg>
                        </button>
                        <div className={style.collapse}>
                            {isOpen && <div className={`${style.panelGrid}`} style={{ '--repeat': 2 }}>
                                {products.map((p) =>
                                    <figure className={style.gridItem} key={p.id}>
                                        <MenuCard href={`/products/${p.slug}`} image={p.image} title={p.title} sizes="45vw" />
                                    </figure>
                                )}
                            </div>}
                        </div>
                        <hr />
                        <Link href="/subscription"> Subscription </Link>
                        <hr />
                        <Link href="/points-of-sale"> Points of sale </Link>
                        <hr />
                        <Link href="/yerbamate"> Yerba Mate </Link>
                        <hr />
                        <Link href="/faq"> FAQ </Link>
                        <hr />
                        <Link href="/contact"> Contact </Link>
                        <br />
                        <button className="change-lang"> English </button>
                        <button className="change-lang"> Francais </button>
                    </div>

                </div>

            </nav>
            <div className={style.overlay} />
        </header>
    )
}
