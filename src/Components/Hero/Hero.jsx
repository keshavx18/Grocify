import React from 'react'
import img from '../../assets/grocery.png'
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section>
      <div className="mx-auto min-h-screen max-w-[1400px] px-10 md:flex flex-row justify-between items-center md:pt-25 pt-32">
        {/* Hero Content */}
        <div className="">
          <span className="bg-orange-100 text-orange-500 rounded-full px-5 py-2">Export Best Quality...</span>
          <h1 className='mt-4 font-bold text-5xl/14 md:text-7xl/20'>Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggis</span> In our City</h1>
          <p className='text-zinc-600 md:text-lg text-md mt-4'>Bred for a high content of benificial substances.Our products are all fresh and healthy.</p>
          <div className="mt-2">
            <Button content="Shop Now" />
          </div>
        </div>
        <div className="">
          <img src={img} className='' alt="" />
        </div>
      </div>
    </section>
  )
}

export default Hero
