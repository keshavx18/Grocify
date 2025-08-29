import React from 'react'

const Heading = ({highlight,content}) => {

    return (
        <div>
            <div className="w-fit mx-auto">
                <h2 className='md:text-5xl text-zinc-800 text-2xl font-bold'><span className='text-orange-500'>{highlight}</span> {content}</h2>
                <div className='md:w-32 w-18 h-1 ml-auto bg-amber-500 mt-2 md:mt-4'></div>
            </div>
        </div>
    )
}

export default Heading
