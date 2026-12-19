import type {ItemCardProps } from '../types/items'
import Link from "next/link";
import '../styles/ItemCard.css'

function ItemCard({item, index} : ItemCardProps) {
    return(
        <Link href={`/encyclopedia/${item.game}/${item.slug}`}>
        <article className="item-card p-[6px] md:p-[8px]" style={{ animationDelay: `${index * 15}ms` }}>
            <img className="item-card__img" src={item.image} alt={item.name} width={280} height={280} loading={index < 8 ? "eager" : "lazy"} />
            <h2 className="item-card__name mx-[2px] mt-[6px] mb-0 text-center text-[14px] md:mx-[4px] md:mt-[12px] md:mb-[2px] md:text-start md:text-[19px]"> {item.name} </h2>
            <p className="item-card__category mx-[2px] mt-0 mb-[2px] text-center text-[13px] md:mx-[4px] md:mb-[4px] md:text-start md:text-[15px]"> {item.category} </p>
        </article>
        </Link>
    )
}

export default ItemCard
