import React, { useState } from 'react'
import logo from '../logo_light.png'
import { Link } from 'react-router-dom'
import Cartpreview from './Cartpreview'
import Whislist from './Whislist'
export default function Head() {
    let [menu,mfunc]=useState(false)
    function Show_menu(){
        mfunc(!menu)
    }
    let [submenu,sfunc]=useState(false)
    function Show_submenu(){
        sfunc(!submenu)
    }
    let [search,s_func]=useState(false)
        function Show_search(){
            s_func(!search)
        }
    
    return (
        <div>
            <div className='header_section'>
                <div className='logo_section'>
                    <Link to="/">
                        <img src={logo} alt='logo' />
                    </Link>
                </div>
                <div className='search_section'>
                    <form>
                        <input type="text" />
                        <button className='search_button'>Search</button>
                    </form>
                </div>
                <div className='icons_section'>
                    <div className='compare_icon'>
                        <a>
                            <span class="material-symbols-outlined">
                                compare_arrows
                            </span>
                        </a>
                    </div>
                    <div className='fav_icon'>
                        <Link to = "/Whislist" >
                            <span class="material-symbols-outlined">
                                favorite
                            </span>
                        </Link>
                    </div>
                    <div className='bag_icon'>
                        <span class="material-symbols-outlined">
                            local_mall
                        </span>
                        <Cartpreview />
                    </div>

                    <div className='login_section'>
                        <div className='person_icon'>
                            <span className="person material-symbols-outlined">
                                person
                            </span>
                        </div>
                        <div className='login_block'>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </div>

                    </div>
                </div>

            </div>
            <div className='Navigation_section'>
                <ul type="none" className='menu_section'>
                    <li className='menu'>
                        <a className='menu_name'>Consumer Electronic</a>
                        <span class="material-symbols-outlined">
                            expand_more
                        </span>
                        <div className='submenu_section'>
                            <div className='subchild_menu'>
                                <h4 className='category_heading'>Electronic</h4>
                                <ul type="none" className='subchild_categories'>
                                    <li>
                                        <Link to="/tv">
                                            TV & Videos
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/headphones">
                                            Headphones
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/mobiles">
                                            Cellphones & Accessories
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div className='subchild_menu'>
                                <h4 className='category_heading'>Accessories </h4>
                                <ul type="none" className='subchild_categories'>
                                    <li>
                                        <Link to="/batteries">
                                            Batteries
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/cables">
                                            Digital Cables
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </li>
                    <li className='menu'>
                        <div className='arrow_icon_heading'>
                            <a className='menu_name'>Pages</a>
                            <span class="material-symbols-outlined">
                                expand_more
                            </span>
                        </div>
                        
                    </li>
                </ul>
                <div className='mbl_view'>
                    <a className='hamburger_icon' >
                        <span class="material-symbols-outlined" onClick={Show_menu}>menu
                        </span>
                        {/* <p>Menu</p> */}
                    </a>
                    <a className='search_icon_mbl'>
                        <span class="material-symbols-outlined" onClick={Show_search}>
                            search
                        </span>
                        {/* <p>Search</p> */}
                    </a>
                    <div className='search_section_mbl' style={{ display: search ? 'block' : 'none' }}>
                        <div className='menu_mbl_heading'>
                            <h3>Menu</h3>
                            <span className="material-symbols-outlined" onClick={Show_search}>
                                close
                            </span>
                        </div>
                        <form>
                            <input type="text" />
                            <button className='search_button'>
                                <span class="material-symbols-outlined">
                                search
                                </span>
                            </button>
                        </form>
                    </div>
                    
                    <ul type="none" className='menu_section_mobile' style={{ display: menu ? 'block' : 'none' }}>
                        <div className='overlayout'></div>
                        <div className='menu_mbl_heading'>
                            <h3>Menu</h3>
                            <span className="material-symbols-outlined" onClick={Show_menu}>
                                close
                            </span>
                        </div>
                        <li className='menu_mbl'>
                            <div className='arrow_icon_heading'>
                                <a>Consumer Electronic</a>
                                <span class="material-symbols-outlined" onClick={Show_submenu}>
                                    expand_more
                                </span>
                            </div>
                            <div className='submenu_section_mbl' style={{ display: submenu ? 'block' : 'none' }}>
                                <div  className='subchild_menu_mbl'>
                                    <h4 className='category_heading_mbl'>Electronic</h4>
                                    <ul type="none" className='subchild_categories_mbl' >
                                        <li>
                                            <Link to="/tv">
                                                TV & Videos
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/headphones">
                                                Headphones
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/mobiles">
                                                Cellphones & Accessories
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                                <div className='subchild_menu_mbl'>
                                    <h4 className='category_heading_mbl' >Accessories </h4>
                                    <ul type="none" className='subchild_categories_mbl'>
                                        <li>
                                            <Link to="/batteries">
                                                Batteries
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/cables">
                                                Digital Cables
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li className='menu_mbl'>
                        <div className='arrow_icon_heading'>
                            <a>Pages</a>
                            <span class="material-symbols-outlined">
                                expand_more
                            </span>
                        </div>
                        </li>   
                    </ul>
                </div>

            </div>
        </div>


    )
}
