import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { CgShoppingCart } from "react-icons/cg";

const ShoppingCart = () => {

  const { cart, removeFromCart } = useContext(CartContext);

  // ✅ TOTAL PRICE
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="container mx-auto p-6 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-xl border-gray-200 border-2 py-20">
          Cart Empty 🛒
        </p>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">

          {/* ITEMS */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center p-4 border rounded-lg"
              >
                <div className="flex gap-5 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover"
                  />

                  <div>
                    <h2 className="font-bold">{item.name}</h2>
                    <p>${item.price}</p>
                    <p>Qty: {item.qty}</p>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="border p-6 rounded-lg h-fit">
            <h2 className="text-xl font-bold mb-4">
              Order Summary
            </h2>

            <p>Total Items: {cart.length}</p>

            <h3 className="text-2xl font-bold mt-4">
              Total Price: ${totalPrice.toFixed(2)}
            </h3>

            <button className="w-full mt-5 bg-black text-white py-3 rounded">
              Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default ShoppingCart;