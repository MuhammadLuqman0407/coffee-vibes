import React from 'react'
import BannerImg from '../../assets/website/BannerCoffee.png'
import BgImage from '../../assets/website/BgImage.png'
import { GrSecure } from 'react-icons/gr';
import { IoFastFood } from 'react-icons/io5';
import { GiFoodTruck } from 'react-icons/gi';

const bgImage = {
    backgroundImage: `url(${BgImage})`,
    backgroundPosition: "center",
    backgroundRepeat: "cover",
    height: "100%",
    width: "100%",
};
const Banner = () => {
    return (
        <>
            <span id='#about'></span>
            <div style={bgImage} className="bg-gray-300 bg-blend-overlay p-7">
                <div className='container min-h-[550px] flex justify-center items-center py-12 sm:py-0'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                        <div data-aos="zoom-in">
                            <img src={BannerImg} alt=""
                                className='max-w-[430px] w-full mx-auto spin drop-shadow-[10px -10px 12px rgba(0,0,0,1)] '
                            />
                        </div>
                        <div className='flex flex-col justify-center gap-6 sm:pt-0'>
                            <h1 data-aos="fade-up" className='font-3xl sm:text-4xl font-bold font-cursive'>Premium Blen Coffee</h1>
                            <p data-aos="fade-up" className='text-sm text-gray-500 tracking-wide leading-5'>
                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Itaque corrupti laboriosam maiores beatae mollitia iusto aliquam adipisci esse sequi? Aliquam nam nemo labore aliquid eveniet pariatur, sed veniam? Et, minus!
                                Consectetur tempora ullam sapiente facilis quis voluptatum dolores exercitationem, accusantium optio mollitia magni recusandae reprehenderit ea, eius placeat velit esse quia voluptatem fugit omnis corporis cupiditate! Repellendus tempora accusantium ipsam!
                            </p>
                            <div className='grid grid-cols-2 gap-6'>
                                <div className='space-y-5'>
                                    <div data-aos="fade-up" className='flex items-center gap-3'>
                                        <GrSecure
                                            className='text-2xl h-12 w-12 shadow-sm p-3 rounded-full bg-red-100'
                                        />
                                        <span>Premium Coffee</span>
                                    </div>
                                    <div data-aos="fade-up" data-aos-delay="300" className='flex items-center gap-3'>
                                        <IoFastFood
                                            className='text-2xl h-12 w-12 shadow-sm p-3 rounded-full bg-orange-100'
                                        />
                                        <span>Hot Coffee</span>
                                    </div>
                                    <div data-aos="fade-up" data-aos-delay="500" data-aos-offset="0" className='flex items-center gap-3'>
                                        <GiFoodTruck
                                            className='text-2xl h-12 w-12 shadow-sm p-3 rounded-full bg-yellow-100'
                                        />
                                        <span>Cold Coffee</span>
                                    </div>
                                </div>
                                <div data-aos="slide-left" className='border-l-4 border-primary/50 pl-6 space-y-3' >
                                    <h1 className="text-2xl font-semibold font-cursive">Tea Lover</h1>
                                    <p className='text-gray-500 text-sm'>
                                        {" "}
                                        Much Like writing code, brewing the perfect cup of tea requires patience, precision, and a dash of passion to create a comforting blend of flavors.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner
