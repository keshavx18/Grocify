import React from 'react'
import Banner from '../Banner/Banner'
import productsList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'

const CategoryPage = ({title,bgImage,categories=[]}) => {
    
    let filteredItems = categories.includes('All')
    ? productsList 
    :productsList.filter(item => categories.includes(item.category))

    const renderProduct = filteredItems.map(product => {
        return (
            <Cards key={product.id} img={product.img} title={product.title} price={product.price} />
        )
    })
    return (
        <div className=''>
            <Banner title={title} img={bgImage} />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-9 max-w-[1400px] px-10 py-20 mx-auto">
                {renderProduct}
            </div>
        </div>
    )
}

export default CategoryPage
