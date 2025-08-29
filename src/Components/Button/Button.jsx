import React from 'react'

const Button = ({ content }) => {
    return (
        <button className='md:px-8 py-3 px-5 border rounded-lg bg-gradient-to-b from-orange-400 to-orange-500 text-white text-sm md:text-lg hover:scale-105 hover:tp-orange-600 transition-all duration-300 cursor-pointer'>
            {content}
        </button>
    )
}

export default Button
