import React, { useEffect, useState } from 'react'
import Head from './Head'
import category_img from '../category_1.jpg'
import h_category_img from '../Category_2.jpg'
import c_category_img from '../category_3.jpg'
import sub_category_tv_1 from '../sub_tv_2.jpg'
import h_cat_img from '../h_cat_img.jpg'
import uhdtv from '../Uhd_tv.jpg'
import f_cat_img from '../f_cat_img.jpg'
import s_cat_img from '../s_cat_img.jpg'
import d_cat_img from '../d_cat_img.jpg'
import d_c_cat_img from '../d_c_img.jpg'
import { Link, useNavigate } from 'react-router-dom'
export default function Plp1() {
    let Categories = [
        {
            id: 0,
            main_category_name: 'Electronic',
            items: [
                { id: 1, category_image: category_img, category_name: 'Tv',products:[
                    {product_id:100,product_name: '4K Ultra HD TV',product_image:uhdtv,price:70000,Description:'Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.'},
                    {product_id: 101, product_name: 'UHD TV',product_image:category_img,price:80000,Description:'Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.'},
                ]},
                { id: 2, category_image: h_category_img, category_name: 'Headphones',products:[
                    {product_id: 102, product_name: 'Over-Ear Headphones',product_image:h_category_img, price:5000,Description:'Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.'},
                    {product_id: 202, product_name: 'Wireless Earbuds',product_image:h_cat_img, price: 6000,Description:'Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.'},
                ]},

                { id: 3, category_image: c_category_img , category_name: 'Mobiles', products:[
                    {product_id: 102, product_name: 'Smart', product_image:c_category_img,price: 30000},
                    {product_id: 202, product_name: 'Filp', product_image:f_cat_img,price: 100000},
                ]},
            ],
        },
      
        {
            id: 1,
            main_category_name: 'Accessories',
            items: [
                { id: 4, category_image: category_img, category_name: 'Cables',products:[
                    {product_id: 102, product_name: 'Wireless Charger', product_image:d_c_cat_img,price: 2000,Description:'Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.'},
                    {product_id: 202, product_name: 'USB_C', product_image:d_cat_img,price: 1000,Description:'Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.'},
                ] },
                { id: 5, category_image: h_category_img, category_name: 'Batteries' },
            ],
        }
        
    ]
    console.log(Categories)
   

    let category_url =window.location.pathname.split("/").pop();
    console.log(category_url)

    let currentCategory = Categories.find(obj =>
        obj.main_category_name.toLowerCase() === category_url.toLowerCase()
      );
      
      let currentsubcategory = Categories.find(obj =>
        obj.items && obj.items.some(item => item.category_name.toLowerCase() === category_url.toLowerCase())
      );
      
      console.log("currentCategory", currentCategory);
      console.log("currentsubcategory", currentsubcategory);
      let nav=useNavigate()
      
      
      function product_details(p_id,p_name,p_price,p_description,p_image){
        localStorage.setItem('product_name',p_name);
        localStorage.setItem('product_price',p_price);
        localStorage.setItem('Description',p_description);
        localStorage.setItem('product_Image',p_image)
        nav(`/products/${p_id}`)
        }
      
      return (
        <div>
          <Head />
          {currentCategory ? (
            <div>
              <div className='top_categories_heading plp_heading'>
                <h1>{currentCategory.main_category_name}</h1>
              </div>
              <ul type='none' className='product_section'>
                {currentCategory.items.map((item) => (
                  <li className='product_block'>
                    <Link to={`/${item.category_name.toLowerCase()}`}>
                      <img src={item.category_image} alt={item.category_name} style={{ width: '170px' }} />
                      <p>{item.category_name}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
      
          {currentsubcategory ? (
            <div>
              {currentsubcategory.items.map((item) => (
                <ul type='none' className='product_section'>
                  <>
                    {item.category_name.toLowerCase() === category_url.toLowerCase() && item.products && item.products.map((p) => (
                          <li className='product_block plp' onClick={()=>product_details(p.product_id,p.product_name,p.price,p.Description,p.product_image)}>
                              <Link to={`/${item.category_name.toLowerCase()}`}>
                              <img src={p.product_image} alt={item.category_name}style={{ width: '170px' }}/>
                              <p className='product_heading'>{p.product_name}</p>
                              <p className='product_price'>Rs.{p.price}</p>
                              </Link>
                              
                          </li>
                      ))}
                      {/* <ul type="none" className='options_products'>
                          <li>
                            <a> 
                                <span class="material-symbols-outlined">
                                  local_mall
                                </span>
                              </a>
                          </li>
                          <li>
                            <a>
                              <span class="material-symbols-outlined">
                                  favorite
                              </span>
                            </a>
                          </li>
                      </ul> */}
                  </>
                   
                </ul>
               
              ))}
            </div>
            
          ) : null}
        </div>
      );

    
      
}
