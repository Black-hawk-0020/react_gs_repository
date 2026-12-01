import "./style.css";
function ProductCard(props) {
  return (
    <>
      <h2>{props.name}</h2>
      <p>Category: {props.category}</p>
      <p>Price: {props.price}</p>
      <p>Number: {props.number}</p>
      <button type="button" onClick={() => props.plus(props.id)}>
        +
      </button>
      <button type="button" onClick={() => props.minus(props.id)}>
        -
      </button>
      <p>{props.completed ? "в наявності" : "Немає в наявності"}</p>
      <button
        className="delete"
        type="button"
        onClick={() => props.delete(props.id)}
      >
        {" "}
        Видалити
      </button>
    </>
  );
}
export default ProductCard;
