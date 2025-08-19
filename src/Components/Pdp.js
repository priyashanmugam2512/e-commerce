import { useEffect, useState } from "react"
import Head from "./Head";
import axios from "axios";
import Skeleton_PdP  from "../Components/Skeleton_Pdp";
export default function Pdp() {
    let [p_name, func] = useState("");
    let [p_price, pfunc] = useState("");
    let [p_description, dfunc] = useState("");
    let [p_image, ifunc] = useState("")
    let [cartsItems, setCartsItems] = useState([])
    let [quantity, qfunc] = useState(1);
    let [loading, setLoading] = useState(false); 

    let link = "https://659f83d05023b02bfe89bf42.mockapi.io/sample"
    let link_1 = "https://68a344b8c5a31eb7bb1fa905.mockapi.io/whish"

    useEffect(() => {
        func(localStorage.getItem('product_name'))
        pfunc(localStorage.getItem('product_price'))
        dfunc(localStorage.getItem('Description'))
        ifunc(localStorage.getItem('product_Image'))
    }, [])

    useEffect(() => {
        axios.get(link).then((e) => {
            setCartsItems(e.data)
        })
    }, [])

    function Add() {
        qfunc(quantity + 1)
    }
    function Sub() {
        qfunc(Math.max(1, quantity - 1));
    }
    function handleAfterSubmit() {
        setLoading(true);
        setTimeout(() => {
            window.location.reload();
        }, 500);
    }

    async function submit(e) {
        e.preventDefault();
        let existing_product = cartsItems.find((item) => item.product_name === p_name)

        if (existing_product) {
            let updatedquan = Number(existing_product.product_quantity) + Number(quantity);
            await axios.put(`${link}/${existing_product.id}`, {
                product_name: existing_product.product_name,
                product_image: existing_product.product_image,
                product_price: existing_product.product_price,
                product_quantity: updatedquan
            });
        } else {
            await axios.post(link, {
                product_name: p_name,
                product_image: p_image,
                product_price: p_price,
                product_quantity: quantity
            });
        }
        alert(`item is added to cart`);
        handleAfterSubmit(); 
    }

    async function wish(e) {
        e.preventDefault();
        await axios.post(link_1, {
            product_name: p_name,
            product_image: p_image,
            product_price: p_price
        });
        alert(`item is added to whishlist!`);
        handleAfterSubmit(); 
    }

    return (
        <div>
            <Head />
            {loading ? (
                <Skeleton_PdP />
            ) : (
                <div className="product_details_section">
                    <div className="product_image_section">
                        <img src={p_image} alt={p_name} />
                    </div>
                    <div className="product_detail_section">
                        <p className="product_name">{p_name}</p>
                        <p className="product_price">Rs.{p_price}</p>
                        <ul>
                            <li>Unrestrained and portable active stereo speaker.</li>
                            <li>Free from the confines of wires and chords</li>
                            <li>20 hours of portable capabilities</li>
                            <li>Double-ended Coil Cord with 3.5mm Stereo Plugs Included</li>
                            <li>3/4″ Dome Tweeters: 2X and 4″ Woofer: 1X</li>
                        </ul>
                        <p>{p_description}</p>

                        <div className="quantity_container">
                            <p>Quantity</p>
                            <div className="quantity_section">
                                <button onClick={Sub}>-</button>
                                <input type="text" value={quantity} readOnly />
                                <button onClick={Add}>+</button>
                            </div>
                        </div>

                        <form onSubmit={submit}>
                            <div className="add_to_cart_section">
                                <input type='submit' value='Add To Cart' />
                            </div>
                        </form>

                        <form onSubmit={wish}>
                            <button type="submit">
                                <span className="material-symbols-outlined">favorite</span>
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
