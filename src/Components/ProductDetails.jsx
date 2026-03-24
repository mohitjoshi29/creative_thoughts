
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [count, setCount] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const data = await response.json();
        setProduct(data);
        console.log(data, "product details");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;
  if (!product) return <h2>No product found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Details Page</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{ width: "200px" }}
        />

        <div>
          <h2>{product.title}</h2>
          <p><strong>Price:</strong> ${product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p>{product.description}</p>
          <p> Quantity : <button onClick={()=>{setCount(count+1)}}>+</button> {count} <button onClick={()=>{setCount(count-1)}}>-</button></p>
          <p><button onClick={() => {
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            cart.push({...product, count: count});
            localStorage.setItem("cart", JSON.stringify(cart));
            alert("Product added to cart!");
          }}>Add to Cart</button></p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;