import React from "react";
import ProductCart from "./ProductCart";

function ProductList({ products, addToCart }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Available Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCart
            key={item.id}
            product={item}
            addToCart={() => addToCart(item)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
