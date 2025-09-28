import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import HeroImg from '../../assets/website/coffee2.png'
// import CoffeeImg from '../../assets/website/coffee_here_section.png'
const Home = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);
    return (
        <div className='min-h-[550px] sm:min-h-[600px] bg-brandDark flex justify-content items-center text-white overflow-y-hidden'>
            <div className='container pb-8 sm:pb-0 w-[90%]'>
                <div className='grid grid-cols-1 sm:grid-cols-2'>
                    <div className='order-2 sm:orxer-1 flex flex-col justify-center gap-6'>
                        <h1 data-aos="fade-up" data-aos-once="true"
                            className="text-5xl sm:text-6xl lg:text-7xl font-bold drop-shadow-lg">
                            Welcome to the  {"   "}
                            <span data-aos="zoom-out" data-aos-delay="300"
                                className="text-primary font-cursive mt-[20px]">Coffee Cafe</span>
                        </h1>
                        <p data-aos="fade-up" data-aos-once="true" className=" text-lg sm:text-xl text-latte/90 font-sans max-w-2xl mx-auto font-medium">
                            A perfect place to enjoy freshly brewed coffee, cozy vibes, and delightful flavors.
                        </p>
                        <button data-aos="fade-up" data-aos-delay="400" className='bg-gradient-to-r from-primary to-secondary border-2 border-primary rounded-full px-4 py-3 text-white hover:scale-105 duration-200 w-[200px] font-medium'> Coffee and Code</button>
                    </div>
                    <div data-aos="zoom-in" data-aos-duration="300" className='min-h-[450px] flex justify-center items-center order-1 sm:order-2 relative '>
                        <img src={HeroImg} 
                            alt="Main Hero Img" 
                            className='w-[300px] sm:w-[450px] sm:scale-110 mx-auto spin'
                        />
                        <div data-aos="fade-left" className='bg-gradient-to-r from-primary to-secondary absolute top-10 left-10 p-3 rounded-xl'>
                            <h1>Hey Coder </h1>
                        </div>
                        <div data-aos="fade-right" className='bg-gradient-to-r from-primary to-secondary absolute bottom-8 right-10 p-3 rounded-xl'>
                            <h1>Best Coffee </h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
