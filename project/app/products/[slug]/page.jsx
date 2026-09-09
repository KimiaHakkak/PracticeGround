import { products } from "@/data/products";
import { notFound } from "next/navigation";

export default async function ProjectPage({ params }){
    const { slug } = await params
    const product = products.find((p) => p.slug === slug);

    if (!product) notFound();

    return(
        <div className="product-page">
            <h1>{ product.title }</h1>
        </div>
    );


}