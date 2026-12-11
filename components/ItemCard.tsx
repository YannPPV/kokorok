import type {ItemCardProps } from '../types/items'
import Link from "next/link";
import '../styles/ItemCard.css'

function ItemCard({item} : ItemCardProps) {
    return(
        <Link href={`/encyclopedia/${item.game}/${item.slug}`}>
        <article className="item-card">
            <img className="item-card__img" src={item.image} alt={item.name} />
            <h2 className="item-card__name"> {item.name} </h2>
            <p className="item-card__category"> {item.category} </p>
        </article>
        </Link>
    )
}

export default ItemCard
