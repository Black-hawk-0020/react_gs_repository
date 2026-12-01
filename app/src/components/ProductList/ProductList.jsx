import { useState } from "react";
import ProductCard from "./ProductCard";
import { productsArr, productsObj } from "./main.js";
function ProductList() {
  const [prod, setProd] = useState(productsArr);
  function plus(id) {
    productsObj.plus(id);
    setProd([...productsObj.products]);
  }
  function minus(id) {
    productsObj.minus(id);
    setProd([...productsObj.products]);;
  }
  function deleteProd(id) {
    productsObj.delete(id);
    setProd([...productsObj.products]);;
  }

  return (
    <div className="products-list">
      <h1>Список товарів</h1>
      <div>
        {prod.map((item) => (
          <ProductCard
            key={item.id}
            {...item}
            plus={plus}
            minus={minus}
            delete={deleteProd}
          />
        ))}
      </div>
    </div>
  );
}
export default ProductList;
