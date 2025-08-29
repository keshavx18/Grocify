import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import productsList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
import { Link } from 'react-router-dom'

const Products = () => {
  const category = ["All", "Fruits", "Vegetable", "Dairy", "SeaFood"]
  
  const [activeTab, setActiveTab] = useState('All');
  let filterItem = activeTab === 'All' ?  productsList : productsList.filter(item => item.category === activeTab)

  const renderCards = filterItem.slice(0,8).map((item, id) => {
    return (
      <div className="" key={id}>
        <Cards img={item.img} price={item.price} title={item.title} />
      </div>
    )
  })

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Our" content="Products" />
        {/* Tabs */}
        <div className="flex flex-wrap gap-4 items-center justify-center mt-10">
          {
            category.map((item, index) => {
              return (
                <button key={index} className={` px-5 py-2 text-lg rounded-lg cursor-pointer ${activeTab === item ? "bg-gradient-to-b from-orange-400 to-orange-500 text-white" : "bg-zinc-100"}`} onClick={() => {
                  setActiveTab(item)
                }} >
                  {item}
                </button>
              )
            })
          }
        </div>
        {/* Product Listing */}
        <div className="grid grid-col-1 md:grid-cols-4 gap-9 mt-20 ">
          {renderCards}
        </div>
        <div className="text-center mt-8">
          <Link to="/allproduct" className='md:px-8 py-3 px-5 border rounded-lg bg-gradient-to-b from-orange-400 to-orange-500 text-white text-sm md:text-lg hover:scale-105 hover:tp-orange-600 transition-all duration-300 cursor-pointer'>View All</Link>
        </div>
      </div>

    </section>
  )
}

export default Products


