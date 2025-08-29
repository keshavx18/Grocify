import React from 'react'
import { FaHeart, FaPlus    } from 'react-icons/fa'
import Button from '../Button/Button'

const Cards = ({ img, title, price }) => {
    return (
        <div className="rounded-2xl bg-zinc-100 p-4">
            {/* Crad Action Tab */}
            <div className='flex justify-between items-center'>
                <span className='text-white text-3xl'><FaHeart /></span>
                <button className='text-white text-xl px-4 py-3 rounded bg-gradient-to-b from-orange-400 to-orange-500'> <FaPlus /> </button>
            </div>
            {/* Card Image */}      
            <div className="h-50 w-full">
                <img src={img} className='w-full h-full object-contain'/>
            </div>
            {/* Card Info */}
            <div className="text-center">
                <h3 className='font-semibold text-lg'>{title}</h3>
                <p className='text-lg font-semibold mt-4 mb-3'>$ {price.toFixed(2)}</p>
                <Button content="Shop Now" />
            </div>
        </div>
    )
}

export default Cards
