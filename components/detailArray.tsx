import '../styles/DetailArray.css';

function DetailArray({ element }: { element: string[] | null }) {
  if (element === null) {
    return <p className="detail-array__unknown"> unknown </p>;
  }
  const listElement = element.map((l) => <li key={l}>{l}</li>);
  return <ul className="detail-array"> {listElement} </ul>;
}

export default DetailArray;