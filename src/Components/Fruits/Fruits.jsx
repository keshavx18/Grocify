import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgFruits from '../../assets/fruits-banner.jpg'

const Fruits = () => {
  return (
    <div>
      <CategoryPage title="Fruit & Veggies" bgImage={BgFruits} categories={['Fruits','Vegetable']} />
    </div>
  )
}

export default Fruits
