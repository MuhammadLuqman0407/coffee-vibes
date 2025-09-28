import React from 'react'
import Logo from '../../assets/website/coffee_logo.png'
import { Link } from 'react-router-dom'
import {FaCoffee} from "react-icons/fa";
import AOS from "aos";
const Menus = [
    {
        id:1,
        name:"Home",
        to: "/logo",
    },
    {
        id:2,
        name:"Services",
        to: "/services",
    },
    {
        id:3,
        name:"About",
        to:'/about',
    }
]

const Navbar = () => {
    return (
        <div className='bg-gradient-to-r from-secondary to-secondary-dark text-white'>
            <div className='container py-2'>
                <div className='flex justify-between items-center gap-4'>
                    <div data-aos="fade-down" data-aos-once="true" className='hover:scale-105 duration-200 '>
                        <Link to="/logo"
                            className="font-bold text-2xl sm:text-3xl flex justify-center items-center gap-2 tracking-wider font-cursive"
                        >
                            <img src={Logo} alt="Logo" className='w-14' />
                            Coffee Cafe
                        </Link>
                    </div>
                    <div data-aos="fade-down" data-aos-once="true" data-aos-delay="300"
                        className='flex justify-between items-center gap-4'>
                        <ul className='hidden sm:flex items-center gap-4 mx-40'> 
                             {/* // mx 40 added herre */}
                            {
                                Menus.map((data,index)=>(
                                    <li key={index}>
                                        <Link to={data.to}
                                            className='inline-block text-xl py-4 px-4 p-10 text-white/70 hover:text-white duration-200'
                                        >
                                            {data.name}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                        <button className='bg-primary/70 px-4 py-2 rounded-full hover:scale-105 duration-200 flex'>
                            Order 
                            <FaCoffee className='text-xl cursor-pointer'/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
