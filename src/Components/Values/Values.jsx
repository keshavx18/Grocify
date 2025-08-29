import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import BasketImg from '../../assets/basket-full-vegetables.png'
import { BiLeftArrow } from 'react-icons/bi';

const Values = () => {
  const leftValues = value.slice(0,2).map(item => {
    return (
      <div className="flex md:flex-row-reverse items-center gap-7" key={item.id}>
        <div className="">
          <span className="flex items-center justify-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{item.icon} </span>
        </div>
        <div className="md:text-right">
          <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
          <p className='text-zinc-600 mt-2'>{item.desc}</p>
        </div>
      </div>
    )
  })
  
  const rightValues = value.slice(2,4).map(item => {
    return (
      <div className="flex items-center gap-7" key={item.id}>
        <div className="">
          <span className="flex items-center justify-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{item.icon} </span>
        </div>
        <div className="">
          <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
          <p className='text-zinc-600 mt-2'>{item.desc}</p>
        </div>
      </div>
    )
  })


  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="our" content="Values" />

        <div className="flex md:flex-row flex-col gap-15 md:gap-5 mt-15">
          {/* Left Div */}
          <div className="md:min-h-100 flex flex-col justify-between gap-15 ">
            {leftValues}
          </div>

          {/* Img Div Or Center Div */}
          <div className="md:flex w-1/2 hidden">
            <img src={BasketImg} alt="" />
          </div>
          {/* Right Div */}
          <div className="md:min-h-100 flex flex-col justify-between gap-15">
            {rightValues}
          </div>

        </div>
      </div>
    </section>
  )
}

export default Values

const value = [
  {
    id: 1,
    title: "Trust and Values",
    desc: "It is a long establish fact that a reader will be distracted by readble",
    icon: <FaHeart />
  },
  {
    id: 2,
    title: "Always Fresh",
    desc: "It is a long establish fact that a reader will be distruced by the readable",
    icon: <FaLeaf />
  },
  {
    id: 3,
    title: "Food Safety",
    desc: "Protecting your health with fresh, hygienic, and carefully handled ingredients every time.",
    icon: <FaShieldAlt />
  },
  {
    id: 4,
    title: "100% Organic",
    desc: "Offering naturally grown, chemical-free produce for a healthier, tastier, and eco-friendly lifestyle.",
    icon: <FaSeedling />
  }

]
