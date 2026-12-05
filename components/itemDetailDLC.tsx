import '../styles/ItemDetailDLC.css'

function ItemDetailDLC({detail}: {detail: boolean}) {
    if (detail === false) {
      return;
    }
    return <li className="item-detail-dlc"> you must get the dlc of this Zelda game to get this item </li>
}

export default ItemDetailDLC