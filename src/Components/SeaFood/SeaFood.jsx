import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgImage from '../../assets/seaFood-banner.jpg'
const SeaFood = () => {
  return (
    <div>
      <CategoryPage title="Sea Food & Meat" bgImage={BgImage} categories={['Meat','SeaFood']}/>   
    </div>
  )
}

export default SeaFood
