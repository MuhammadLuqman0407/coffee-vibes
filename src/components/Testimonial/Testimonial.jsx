import React from 'react'
import Slider from 'react-slick'
import user1 from '../../assets/website/user-1.jpg'
import user2 from '../../assets/website/user-2.jpg'
import user3 from '../../assets/website/user-3.jpg'
import user4 from '../../assets/website/user-4.jpg'
import user5 from '../../assets/website/user-5.jpg'
// import user6 from '../../assets/website/user-6.png'
// import user7 from '../../assets/website/user-7.png'
const TestimonalData = [
    {
        id: 1,
        name: "Latte Lover",
        text: "Smooth and creamy! The latte had the perfect balance of espresso and milk. Definitely my go-to morning drink.",
        img: user1
    },
    {
        id: 2,
        name: "Espresso Expert",
        text: "Rich, bold flavor with a strong aroma. The espresso shot was exactly what I needed to kickstart my day!",
        img: user2
    },
    {
        id: 3,
        name: "Cappuccino Craze",
        text: "The foam was light and fluffy, and the coffee had a wonderful nutty flavor. Perfect for a cozy afternoon.",
        img: user3
    },
    {
        id: 4,
        name: "Mocha Magic",
        text: "Delicious blend of chocolate and coffee. Sweet but not overpowering, great for dessert lovers!",
        img: user4
    },
    {
        id: 5,
        name: "Americano Admirer",
        text: "Simple yet satisfying. Strong coffee flavor without being too bitter. Great for a classic coffee experience.",
        img: user5
    },
    // More cards for demonstration
    // {
    //     id: 6,
    //     name: "Macchiato Marvel",
    //     text: "A delightful mix of espresso and milk foam. The presentation was beautiful and the taste was spot on!",
    //     img: user6
    // },
    // {
    //     id: 7,
    //     name: "Flat White Fan",
    //     text: "Smooth texture and rich flavor. The flat white was a pleasant surprise!",
    //     img: user7
    // }
];


const Testimonial = () => {
        const settings = {
        dots: true,
        arrows: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        cssEase: "linear",
        pauseOnHover: true,
        pauseOnFocus: true,
    // arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: false,
                },
            },
        ],
    }
  return (
    <div className='py-14 mb-10 w-full flex justify-center'>
        <div className='w-[85%] mx-0 m-auto max-w-screen-xl flex flex-col items-center'>
            <div data-aos="fade-up" className='text-center mb-20'>
                <h1 className='text-4xl font-bold font-cursive text-gray-800'>
                    Testimonials
                </h1>
            </div>
            <div className='w-full flex justify-center' data-aos="zoom-in">
                <Slider {...settings} className='w-full pl-9'>
                    {
                        TestimonalData.map((data) => {
                            return (
                                    <div className='my-2 flex justify-center w-full' key={data.id}>
                                        <div className='flex flex-col gap-4 py-8 px-2 mx-auto rounded-xl relative w-full max-w-xs items-center text-center justify-center shadow-lg transition-transform duration-300'>
                                        <div className='mb-4 flex justify-center'>
                                            <img src={data.img} alt="" 
                                                className='w-28 h-28 mx-auto block object-cover rounded-full border-4 border-white shadow-lg'
                                            />
                                        </div>
                                        <div className='flex flex-col items-center gap-4'>
                                            <div className='space-y-3'>
                                                <p className='text-xs text-gray-500'>{data.text}</p>
                                                <h1 className='text-xl font-bold text-black/60 font-cursive'>{data.name}</h1>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    }
                </Slider>
            </div>
        </div>
    </div>
  )
}

export default Testimonial
