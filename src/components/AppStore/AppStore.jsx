import React from 'react'
import AppStoreImg from '../../assets/website/app_store.png'
import PlayStoreImg from '../../assets/website/play_store.png'
import CoffeeImg from '../../assets/website/coffee-hero-section.png'
// const backgroundStyle ={
//     backgroundPosition:"center",
//     backgroundRepeat:"no-repeat",
//     backgroundSize:'cover',
//     height:'100%',
//     width:'100%',
// }
const AppStore = () => {
  return (
    <>
        <div className='p-10 bg-brandDark flex justify-content items-center text-white overflow-y-hidden'>
            <div className='container'>
                <div className='grid grid-cols-1 sm:grid-cols-2 items-center gap-4'>
                        <div data-aos="fade-up" data-aos-duration="500" className='space-y-4 max-w-xl mx-auto sm:pl-[100px] pl-0 text-center sm:text-left order-2 sm:order-1'>
                        <h1 className='text-2xl text-center sm:text-left sm:text-4xl font-semibold pl-3 text-white/90'>
                            Coffee Cafe is available for Andrios and ISO
                        </h1>
                        <div className='flex flex-wrap justify-center sm:justify-start items-center '>
                            <a href="#">
                                <img src={PlayStoreImg} alt="" 
                                    className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px] gap-3'
                                />
                            </a>
                             <a href="#">
                                <img src={AppStoreImg} alt=""
                                    className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px] gap-3'
                                />
                             </a>
                        </div>
                    </div>
                        <div className='flex justify-center sm:block order-1 sm:order-2'>
                            <img src={CoffeeImg} alt=""
                                className='h-[180px] sm:h-[400px] sm:pl-10 transform sm:translate-x-[100px] transition duration-300 ease-in-out hover:scale-110 mx-auto'
                            />
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default AppStore
