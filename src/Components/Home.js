import React from 'react'
import banner from '../bannerimage.jpeg'
import subbanner from '../sub_banner.jpeg'
import Head from './Head'
import category_img from '../category_1.jpg'
import h_category_img from '../Category_2.jpg'
import { Link } from 'react-router-dom'
export default function Home() {
    let category=[{id:0,category_image:category_img,category_name:'Electronic'},
    {id:2,category_image:h_category_img,category_name:'Accessories'},
]
    let category_items= category.map(cat=>
        <li className='product_block'>
            <Link to={`/${cat.category_name.toLowerCase()}`}>
                <img src={cat.category_image} style={{width:'170px'}}/>
                <p>{cat.category_name}</p>
            </Link>
        </li>
    )
  return (
    <div>
        <Head/>
        <div className='banner_section'>
            <img src={banner} alt="banner_image" className='banner_image'/>
            {/* <div className='sub_banner_section'>
                <img src={subbanner} alt="subbanner" className='sub_image'/>
                <img src={subbanner} alt="subbanner"/>
            </div> */}
        </div>
        <div>
            <div className='top_categories_heading'>
                <h1>Top Categories</h1>
            </div>
           <ul type="none" className='product_section'>{category_items}</ul>
        </div>
    </div>

  )
}
