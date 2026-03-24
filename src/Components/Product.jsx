import React, {  useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";

const Product = () => {
    const [dataList,setDataList]=useState([]);
    //   const navigate = useNavigate();

    const [cart,setCart]=useState([]);

    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(data => {
    console.log(data)
    setDataList(data);
  });
    },[]);  

    // Clicking a product redirects to Product Details Page.
    // const goToDetailedPage = (id) => {
    //     navigate(`/product-details/${id}`);
    // //    <Link to={`/product-details/${item.id}`}>View Details</Link>
    // }

    console.log(dataList,"dataList");


    const addToCart = (item) => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(item);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Product added to cart!");
        setCart(cart);
    }

    console.log(cart,"cart");

    return (
        <div>
            <h1>Products Page</h1>
         

<div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
    <table className="w-full text-sm text-left rtl:text-right text-body">
        <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
            <tr>
                <th scope="col" className="px-6 py-3 font-medium">
                    Product Image
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Product name
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Color
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Category
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Price
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Stock
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Action
                </th>
            </tr>
        </thead>
        <tbody>
            { dataList.map((item)=>{
                return(
                    <tr className="bg-neutral-primary border-b border-default">
                        <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                            <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                        </th>
                        <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                            {item.title}
                        </th>
                        <td className="px-6 py-4">
                            {item.color || "Silver"}
                        </td>
                        <td className="px-6 py-4">
                            {item.category || "Laptop"}
                        </td>
                        <td className="px-6 py-4">
                            ${item.price || 2999}
                        </td>
                        <td className="px-6 py-4">
                            {item.stock || 231}
                </td>
                <td className="px-6 py-4">
                    <div className="flex flex-row">
                    <button className="text-blue-500 border border-2 hover:underline mr-2" onClick={() =>{addToCart(item)}}>Add to Cart</button>
                    
                    {/* <button className="text-blue-500 hover:underline" onClick={()=>{goToDetailedPage(item.id)}} >
                        View Details
                    </button> */}
                    <Link to={`/home/products/product-details/${item.id}`}>View Details</Link> 
                    </div>
                </td>
            </tr>
             ) })
        }
        </tbody>
    </table>
</div>
<div>
    <Outlet />
</div>

        </div>
    )
}

export default Product;
