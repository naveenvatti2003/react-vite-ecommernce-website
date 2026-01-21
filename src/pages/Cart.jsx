import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import image from "../assets/JEMA GER 1722-09.jpg";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../features/cart/cartSlice";


function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const cartTotal = useSelector((state) => state.cart.cartTotal);
  if (items.length === 0) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <p className="text-xl font-semibold text-gray-600 mb-4">
        Your cart is empty
      </p>

      <img
        src={image}
        alt="Empty Cart"
        className="w-72 opacity-80"
      />

      <button
        onClick={() => navigate("/shop")}
        className="mt-6 px-6 py-2 bg-red-600 text-white rounded hover:bg-green-700"
      >
        Continue Shopping
      </button>
    </div>
  );
}

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Your Cart</h2>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* LEFT: PRODUCTS */}
        <div className="md:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center bg-white p-4 rounded-lg shadow"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
              />

              <div className="flex-1 ml-4">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-green-600 font-bold">
                  ₹{Math.round(item.price * 80)}
                </p>
                <p className="text-gray-500 text-sm">
                  Item Total: ₹{Math.round(item.totalPrice * 80)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="ml-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="bg-white p-6 rounded-lg shadow h-fit">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>

          <div className="flex justify-between mb-2 text-sm">
            <span>Items</span>
            <span>{items.length}</span>
          </div>

          <div className="flex justify-between mb-2 text-sm">
            <span>Delivery</span>
            <span className="text-green-600">Free</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>₹{Math.round(cartTotal * 80)}</span>
          </div>

          {/* CHECKOUT BUTTON */}
          <button
            onClick={() => navigate("/checkout")}
            className="
              mt-6 w-full py-3
              bg-green-600 text-white
              rounded-lg font-semibold
              hover:bg-green-700 transition
            "
          >
            Proceed to Checkout
          </button>

          <button
            onClick={() => dispatch(clearCart())}
            className="
              mt-3 w-full py-2
              border border-red-500 text-red-500
              rounded-lg hover:bg-red-50
            "
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}
export default Cart;

