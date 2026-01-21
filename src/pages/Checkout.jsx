
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";



function CheckOut(){
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handlePlaceOrder = () => {
        alert("Order placed successfully ✅");
        dispatch(clearCart());
        navigate("/");
    };

    const items = useSelector((state)=>state.cart.items)
    const cartTotal = useSelector((state)=>state.cart.cartTotal)
    
    if(items.length===0){
        return(
             <p className="text-center py-10 text-gray-600">
                No items to checkout.
            </p>
        )
    }
    
    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-8 text-center">Checkout</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* LEFT: ADDRESS FORM */}
            <div className="md:col-span-2 bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Billing Details</h3>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                type="text"
                placeholder="Full Name"
                className="border p-2 rounded"
                />
                <input
                type="text"
                placeholder="Phone Number"
                className="border p-2 rounded"
                />
                <input
                type="text"
                placeholder="Address"
                className="border p-2 rounded md:col-span-2"
                />
                <input
                type="text"
                placeholder="City"
                className="border p-2 rounded"
                />
                <input
                type="text"
                placeholder="Pincode"
                className="border p-2 rounded"
                />
            </form>
            </div>

            {/* RIGHT: ORDER SUMMARY */}
            <div className="bg-white p-6 rounded-lg shadow h-fit">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

            <div className="space-y-2 text-sm">
                {items.map((item) => (
                <div
                    key={item.id}
                    className="flex justify-between"
                >
                    <span className="line-clamp-1">
                    {item.title} × {item.quantity}
                    </span>
                    <span>
                    ₹{Math.round(item.totalPrice * 80)}
                    </span>
                </div>
                ))}
            </div>
            <hr className="my-4" />
            <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{Math.round(cartTotal * 80)}</span>
            </div>
            <button
                onClick={handlePlaceOrder}
                className="
                mt-6 w-full py-3
                bg-green-600 text-white
                rounded-lg font-semibold
                hover:bg-green-700 transition
                ">
                Place Order
            </button>
            </div>
        </div>
        </div>
    );
}
export default CheckOut