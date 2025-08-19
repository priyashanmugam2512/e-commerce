import React, { useEffect, useState } from "react";
import Head from "./Head";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Plp() {
  const [wishlist, setWishlist] = useState([]);
  const link_1 = "https://68a344b8c5a31eb7bb1fa905.mockapi.io/whish"; 
  const cartLink = "https://659f83d05023b02bfe89bf42.mockapi.io/sample"; 
  useEffect(() => {
    axios.get(link_1).then((res) => {
      setWishlist(res.data);
    });
  }, []);
  function remove(id) {
    axios.delete(`${link_1}/${id}`).then(() => {
      setWishlist((prev) => prev.filter((item) => item.id !== id));
    });
  }
  function addToCart(item) {
    axios.post(cartLink, {
      product_name: item.product_name,
      product_price: item.product_price,
      product_image: item.product_image,
      product_quantity: 1,
    }).then(() => {
      remove(item.id);
      alert(`${item.product_name} added to cart!`);
     window.location.reload();
    });
  }
  return (
    <div>
      <Head />
      <div className="top_categories_heading plp_heading">
        <h1>Wishlist</h1>
      </div>

      {wishlist.length > 0 ? (
        <table className="cart_section">
          <thead>
            <tr className="cart_row_heading">
              <th>Product Image</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {wishlist.map((item) => (
              <tr key={item.id}>
                <td data-label="Product Image">
                  <img
                    src={item.product_image}
                    alt={item.product_name}
                    style={{ width: "60px" }}
                  />
                </td>
                <td data-label="Product Name">{item.product_name}</td>
                <td data-label="Price">{item.product_price}</td>
                <td data-label="Action" className="action">
                  <button onClick={() => remove(item.id)}>
                    <span className="material-symbols-outlined">close</span>
                  </button>
                  <button onClick={() => addToCart(item)}>
                    <span className="material-symbols-outlined">local_mall</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="cart_message_empty">Wishlist is Empty</p>
      )}

      <div>
        <div className="continue_shopping_section">
          <Link to="/">Back</Link>
        </div>
      </div>
    </div>
  );
}
