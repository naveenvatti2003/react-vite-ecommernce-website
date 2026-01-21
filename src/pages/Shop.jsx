import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";

function Shop() {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products.filteredItems);
  const loading = useSelector((state) => state.products.loading);
  const error = useSelector((state) => state.products.error);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return <p className="text-center py-10">Loading products...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 bg-gray-50 rounded-lg">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Shop Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.length > 0 ? (
          products.map((product) => (
            <div
              key={product.id}
              className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-lg transition-all"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain mb-4"
              />

              <h3 className="text-sm font-semibold line-clamp-2">
                {product.title}
              </h3>

              <p className="text-green-600 font-bold mt-2">
                ₹{Math.round(product.price * 80)}
              </p>

              <button
                onClick={() => dispatch(addToCart(product))}
                className="mt-3 px-4 py-1.5 text-sm text-white bg-red-500 rounded-md hover:bg-red-600"
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found
          </p>
        )}
      </div>
    </div>
  );
}

export default Shop;
