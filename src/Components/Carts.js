import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Head from './Head'
import { Link } from 'react-router-dom'
export default function Carts() {
    let [carts_items, dis_fun] = useState([])
    let link = 'https://659f83d05023b02bfe89bf42.mockapi.io/sample'
    useEffect(() => {
        axios.get(link).then((s) => {
            dis_fun(s.data)

        })
    }, [])
    console.log(carts_items)
    function remove(id) {
        axios.delete(`${link}/${id}`).then(() => {
            axios.get(link).then((s) =>
                dis_fun(s.data)
            )
            window.location.reload();
        })

    }
    function update_quantity(id,quan){
        axios.put(`${link}/${id}`,{product_quantity:quan}).then(()=>{
            axios.get(link).then((s) =>
            dis_fun(s.data)
        )
        })
    }
    return (
        <div>
            <Head />
            <div className='top_categories_heading plp_heading'>
                <h1>Cart</h1>
            </div>
            {
                 carts_items.length > 0 ? (
                    <table className='cart_section'>
                    <tr className='cart_row_heading'>
                        <th>Product Image</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Action</th>
                    </tr>
                    {
                        carts_items.map((e) =>
                            <tr>
                                <td data-label="Product Image">
                                    <img src={e.product_image} />
                                </td>
                                <td data-label="Product Name">{e.product_name}</td>
                                <td data-label="Price">{e.product_price}</td>
                                <td data-label="Quantity"><div className='quantity_section cart_section_quan'><button onClick={()=>update_quantity(e.id,(Math.max(1,e.product_quantity-1)))}>-</button><input type='type' value={e.product_quantity}/><button onClick={()=>update_quantity(e.id,e.product_quantity+1)}>+</button></div></td>
                                <td data-label="Total">{eval(e.product_quantity*e.product_price)}</td>
                                <td data-label="Action"className='action'><button onClick={() => remove(e.id)}><span class="material-symbols-outlined">close</span></button></td>
                            </tr>
                        )
    
                    }
                    </table>
                 ):(
                   <p className='cart_message_empty'>Cart is Empty</p>
                )
            }
            <div>
                <div className='continue_shopping_section'>
                    <Link to="/">Back</Link>
                </div>
                <div className='total_section'>
                    
                </div>
            </div>
            
        </div>


    )
}
