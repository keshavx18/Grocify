import React from 'react'
import Heading from '../Heading/Heading'
import fruitandveggies from "../../assets/fruits-and-veggies.png"
import seaFood from "../../assets/meat-and-seafood.png"
import dairyAndEgg from "../../assets/dairy-and-eggs.png"
import { Link } from 'react-router-dom'
const Category = () => {
    const renderCards = category.map((card) => {
        return (
            <div className="flex-1 basis-[300px]" key={card.id}>
                {/* Card Image */}
                <div className=" w-full min-h-[30vh] relative -mb-8">
                    <img src={card.img} className='object-cover absolute bottom-0' alt="" />
                </div>
                {/* Card Content */}
                <div className="bg-zinc-100 rounded p-10">
                    <h1 className='font-bold text-3xl text-zinc-800'>{card.title}</h1>
                    <p className='mt-4 text-zinc-600 mb-4'>{card.desc}</p>
                    
                    <Link to={card.path} className='md:px-8 py-3 px-5 border rounded-lg bg-gradient-to-b from-orange-400 to-orange-500 text-white text-sm md:text-lg hover:scale-105 hover:tp-orange-600 transition-all duration-300 cursor-pointer'>See All </Link>
                </div>
            </div>
        )
    })
    return (
        <section >
            <div className='max-w-[1400px] mx-auto px-10 py-20'>
                <Heading highlight="Shop" content="By Category" />


                <div className="flex flex-wrap gap-10 items-center md:mt-15">
                    {renderCards}
                </div>
            </div>
        </section>
    )
}

export default Category

const category = [
    {
        id: 1,
        title: "Fruit & Veggies",
        desc: "Fresh,organic produce sourced daily from local farms.Explore a wide range of seasonal fruit and crip vegetable",
        img: fruitandveggies,
        path : '/fruits'
    },
    {
        id: 2,
        title: "Dairy & Eggs",
        desc: "Wholesome dairy products and free-range eggs.From creamy milk and yogurt to artisanal cheeses",
        img: dairyAndEgg,
        path : '/dairy'
    },
    {
        id: 3,
        title: "Meat & SeaFood ",
        desc: "Fresh, organic produce sourced daily from local farms,Explore a wide range of seasonal fruits and crisp vegetables",
        img: seaFood,
        path : '/seafood'
    },
]