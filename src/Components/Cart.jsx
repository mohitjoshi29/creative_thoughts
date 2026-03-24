import React from "react";
import { Outlet } from "react-router-dom";

const Cart = () => {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    return (
        <div>
            <h1 className="pb-2">Cart Page</h1>
            <p className="pb-4 font-bold">list of items (cart added items)</p>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    {cartItems.map((item, index) => (
                        <div className="border border-b p-4 w-full" key={index}>
                            <image src={item.image} alt={item.title} style={{ width: "100px" }} />
                            <h3>item: {item.title}</h3>
                            <p>Price: ${item.price} <button onClick={() => {
                                const updatedPrice = prompt("Enter new price:", item.price);
                                if (updatedPrice !== null && !isNaN(updatedPrice)) {
                                    const updatedCart = [...cartItems];
                                    updatedCart[index].price = parseFloat(updatedPrice);
                                    localStorage.setItem("cart", JSON.stringify(updatedCart));
                                    window.location.reload();
                                }
                            }}>Update Product Price</button></p>
                            <p>Quantity:<button onClick={() => {
                                const updatedCart = [...cartItems];
                                updatedCart[index].count += 1;
                                localStorage.setItem("cart", JSON.stringify(updatedCart));
                                window.location.reload();
                            }}>+</button> {item.count?item.count:1}<button onClick={() => {
                                const updatedCart = [...cartItems];
                                if (updatedCart[index].count > 1) {
                                    updatedCart[index].count -= 1;
                                } else {
                                    updatedCart.splice(index, 1);
                                }
                                localStorage.setItem("cart", JSON.stringify(updatedCart));
                                window.location.reload();
                            }}>-</button></p>
<button onClick={() => {
                                const updatedCart = [...cartItems];
                                updatedCart.splice(index, 1);
                                localStorage.setItem("cart", JSON.stringify(updatedCart));
                                window.location.reload();
                            }}>Remove</button>
                        </div>
                    ))}
                </div>
            )}

            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
            style={{background:"blue"}} onClick={() => window.location.href = "checkout"}>Proceed to Checkout</button>

            <div>
                <Outlet/>
            </div>
        </div>
    );
};

export default Cart;