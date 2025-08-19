import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
export default function Cartpreview() {
    let [carts_items, dis_fun] = useState([])
    let link = 'https://659f83d05023b02bfe89bf42.mockapi.io/sample'
    useEffect(() => {
        axios.get(link).then((s) => {
            dis_fun(s.data)
            console.log('ll', s.data);
        })
    }, [])
    function remove(id){
            axios.delete(`${link}/${id}`).then(()=>{
                axios.get(link).then((e)=>{
                    dis_fun(e.data)
                })
            })
    }
    console.log('carts_items length:', carts_items.length)
    return (
        <div>
            <div className='cart_count'>{carts_items.length}</div>
            <div className='cart_preview_whole_section'>
                {carts_items.length > 0 ? (
                    <>
                        {carts_items.map((e) => (
                            
                            <div className='cart_preview_section'>
                                <div className='cartpreview_image_section'>
                                    <img src={e.product_image} alt={e.product_name} style={{ width: '56px' }} />
                                </div>
                                <div className='cartpreview_details_section'>
                                    <p>{e.product_name}</p>
                                    <p>{e.product_quantity} * {e.product_price}</p>
                                </div>
                                <div className='action'>
                                    <button onClick={() => remove(e.id)}><span class="material-symbols-outlined">close</span></button>
                                </div>
                               
                            </div>
                        ))} 
                        <div className='view_cart_button'>
                            <Link to='/cart'>View Cart</Link>
                        </div>
                    </>
                  
                ) : (
                    <div className='cart_preview_section'>
                        <p>No items in the cart.</p>
                    </div>

                )}
               

            </div>
        </div>


    )
}
