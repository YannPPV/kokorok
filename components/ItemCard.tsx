import type {ItemCardProps } from '../types/items'
import Link from "next/link";
import '../styles/ItemCard.css'

function ItemCard({item} : ItemCardProps) {
    return(
        <Link href={`/encyclopedia/${item.game}/${item.slug}`}>
        <article className="item-card">
            <img className="item-card__img" src={item.image} alt={item.name} />
            <h3 className="item-card__name"> {item.name} </h3>
            <p className="item-card__category"> {item.category} </p>
        </article>
        </Link>
    )
}

export default ItemCard
