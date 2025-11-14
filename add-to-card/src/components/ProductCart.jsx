function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-purple-300 p-4 rounded-lg shadow hover:bg-purple-400 transition-all duration-300 flex flex-col">
      <div className="flex justify-center items-center h-40 mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>

      <h3 className="text-base font-semibold mb-2 line-clamp-2">
        {product.title}
      </h3>

      <p className="text-xl font-bold text-purple-800 mb-4">₹ {product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto bg-purple-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
