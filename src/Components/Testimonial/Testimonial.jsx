import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Heading from '../Heading/Heading'
import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";
import customer01 from '../../assets/customer1.jpg'
import customer02 from '../../assets/customer2.jpg'
import customer03 from '../../assets/customer3.jpg'
import customer04 from '../../assets/customer4.jpg'
import customer05 from '../../assets/customer5.jpg'
import { FaStar } from "react-icons/fa";



function Testimonial() {
  return (
    <section>
      <div className="max-w-[1400px] px-10 mx-auto py-20">
        <Heading highlight="Customers" content="Saying" />
        {/* Slider Buttons */}
        <div className="flex gap-3 justify-end py-5">
          <button className='custom-prev text-xl text-zinc-800 bg-zinc-100 w-10 h-10 flex justify-center items-center rounded-lg hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer' >
            <MdArrowBackIosNew />
          </button>
          <button className='custom-next text-xl text-zinc-800 bg-zinc-100 w-10 h-10 flex justify-center items-center rounded-lg hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
            <MdArrowForwardIos />
          </button>
        </div>

        <Swiper
        navigation={{
          nextEl:".custom-next",
          prevEl:".custom-prev"
        }}
        loop={true}

        breakpoints={{
          640:{slidesPerView: 1, spaceBetween : 20},
          760:{slidesPerView: 2, spaceBetween : 20},
          1024:{slidesPerView: 3, spaceBetween : 20},
        }}
        modules={[Navigation]} className="mySwiper">
          {/* <SwiperSlide>Slide 1</SwiperSlide> */}
          {
            review.map(item => {
              return (
                <SwiperSlide className="p-8 bg-zinc-100 rounded-lg">
                  {/* Profile Section */}
                  <div className="flex items-center gap-5">
                    {/*profile Image */}
                    <div className="outline-2 outline-orange-500 outline-offset-1 rounded-full  p-1">
                      <img src={item.image} className='w-16 h-16 rounded-full object-cover' alt="" />
                    </div>
                    <div className="">
                      <h5 className='text-xl font-bold'>{item.name}</h5>
                      <p className='text-zinc-600'>{item.profession}</p>
                      <span className='flex items-center gap-1 mt-3 text-yellow-400 text-xl'>
                        {Array.from({length:item.rateing},(_,index)=>(
                          <FaStar />
                        ))}
                      </span>
                    </div>
                  </div>
                  <div className="my-10 min-h-15vh">
                    <p className='text-zinc-600'>{item.review}</p>
                  </div>
                </SwiperSlide>
              )
            })
          }

        </Swiper>

      </div>
    </section>
  )
}

export default Testimonial

const review = [
  {
    id: 1,
    name: "Emily Johnson",
    profession: "Food Blogger",
    rateing: "4",
    review: "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly service.",
    image: customer01,
  },
  {
    id: 2,
    name: "David Smith",
    profession: "Chef",
    rateing: "5",
    review: "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples.",
    image: customer02,
  },
  {
    id: 3,
    name: "Alya Zahra",
    profession: "Model",
    rateing: "4",
    review: "Shopping online with FreshBasket has saved me so much time. I trust them for my family's weekly groceries—always fresh, affordable, and reliable.",
    image: customer03,
  },
  {
    id: 4,
    name: "Carlos Mendes",
    profession: "Fitness Coach",
    rateing: "3",
    review: "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
    image: customer04,
  },
  {
    id: 5,
    name: "Natcha Phongchai",
    profession: "Nutritionist",
    rateing: "5",
    review: "FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.",
    image: customer05,
  }
];

