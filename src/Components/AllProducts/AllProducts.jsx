import React from 'react'
import BgImage from '../../assets/all-banner.jpg'
import CategoryPage from '../CategoryPage/CategoryPage'
const AllProducts = () => {
  return (
    <div>
      <CategoryPage title="All Product" bgImage={BgImage} categories={["All"]} />
    </div>
  )
}

export default AllProducts
