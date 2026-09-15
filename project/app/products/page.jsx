import style from "./products.module.css"
import { products } from "../../data/products"
import Image from "next/image";
import Link from "next/link";

export default function ProductsPage(){
    return(
        <>
            <div></div>
            <div className={style.grid}>
                {products.map((p) => 
                <Link href={`/products/${p.slug}`}>
                    <figure className={style.product} key={p.id}>
                        <span> {p.title} </span>
                        <Image src={p.image} alt={p.title} style={{objectFit: "cover"}} fill sizes="(max-width: 768px) 50vw, 33vw" />
                    </figure>
                </Link>
                )}
                <figure className={style.product}></figure>
            </div>
        </>
    )
}