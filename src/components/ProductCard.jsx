export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain"
      />
      <h2 className="mt-4 font-semibold text-sm">
        {product.title.substring(0, 40)}...
      </h2>
      <p className="text-blue-600 font-bold mt-2">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}