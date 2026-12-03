import type { ReactElement } from "react";
import type { Properties } from "../types/items";
import "../styles/DetailProperties.css";

function DetailProperties({ detail }: { detail: Properties | null }) {
  if (detail === null) {
    return <p className="detail-properties__unknown"> unknown </p>;
  }
  let elt: ReactElement[]= []
  for (const [key, value] of Object.entries(detail)) {
    elt = [...elt, <li key={key} className="detail-properties__item"> <span className="detail-properties__key">{key}</span> {value} </li>]
  }
  return <ul className="detail-properties"> {elt} </ul>;
}

export default DetailProperties