import React from "react";

const CheckoutPage = () => {

        const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
        const totalItems = cartItems.reduce((total, item) => total + item.count, 0);
        const totalAmount = cartItems.reduce((total, item) => total + item.price * item.count, 0);

        console.log(cartItems, "checkout cart items");
        console.log(totalItems, "total items");
        console.log(totalAmount, "total amount");

    return (
        <div>
            <h1>Checkout Page</h1>
            <p>Display order summary and total price.</p>
            <p>Provide a form to enter shipping details (name, address, contact).</p>

            <p><strong>Total Items:</strong> {totalItems}</p>
            <p><strong>Total Amount:</strong> ${totalAmount.toFixed(2)}</p>

            {totalAmount > 0 && <button onClick={() => {
                alert("Order Placed Successfully");
                localStorage.removeItem("cart");
                window.location.href = "/home";
            }}>Confirm Order</button>}
            </div>
    )
}

export default CheckoutPage;