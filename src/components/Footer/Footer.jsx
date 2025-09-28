import React from 'react'
import {FaFacebook,FaInstagram,FaLinkedin} from "react-icons/fa6"
// import FooterBg from '../../assets/website/Coffee cafe.mhtml'

const FooterLinks = [
    {
        title:"Home",
        link:"/#",
    },
    {
        title:"About",
        link:"/#about",
    },
    {
        title:"Contact",
        link:"/#contact",
    },
    {
        title:"Blog",
        link:"/#blog",
    },
];


const Footer = () => {
  return (
        <footer className="bg-gradient-to-r from-[#6f4e37] via-[#c7a17a] to-[#6f4e37] text-white pt-10 pb-4">
            <div className="container mx-auto px-4 flex flex-col items-center justify-center">
                {/* Brand & Description */}
                <a href="#" className="font-semibold tracking-widest text-3xl sm:text-4xl font-cursive mb-2 text-center drop-shadow-lg">
                    Coffee Cafe
                </a>
                <p className="pt-2 text-center text-base text-[#f5e9da] max-w-xl mb-6">
                    Crafted Coffee, Cozy Vibes, Unforgettable Moments - Your Perfect Cup Awaits.
                </p>
                {/* Navigation Links */}
                <div className="flex flex-col items-center mb-6">
                    <h3 className="font-bold mb-2 text-lg text-[#f5e9da]">Quick Links</h3>
                    <ul className="flex gap-6 flex-wrap justify-center">
                        {FooterLinks.map((item, idx) => (
                            <li key={idx}>
                                <a href={item.link} className="hover:text-[#ffffff] transition-colors duration-200 text-lg font-medium">
                                    {item.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                {/* Social Icons */}
                <div className="flex flex-col items-center mb-6">
                    <h3 className="font-bold mb-2 text-lg text-[#f5e9da]">Follow Us</h3>
                    <div className="flex gap-6">
                        <a href="#" aria-label="Facebook" className="hover:text-[#ffffff] text-3xl">
                            <FaFacebook />
                        </a>
                        <a href="#" aria-label="Instagram" className="hover:text-[#ffffff] text-3xl">
                            <FaInstagram />
                        </a>
                        <a href="#" aria-label="LinkedIn" className="hover:text-[#ffffff] text-3xl">
                            <FaLinkedin />
                        </a>
                    </div>
                </div>
                <div className="border-t border-[#f5e9da]/30 w-full mt-8 pt-4 text-center text-xs text-[#f5e9da]">
                    &copy; {new Date().getFullYear()} Coffee Cafe. All rights reserved.
                </div>
            </div>
        </footer>
  )
}

export default Footer
