import React from 'react'

const Banner = ({ title,img}) => {
  return (
    <div className="bg-cover bg-center h-[50vh] mt-[25px] flex justify-center items-center relative"
    style={{backgroundImage:`url(${img}`}}
    >
      <h2 className="text-5xl text-zinc-800 bg-white p-5 rounded-xl font-bold z-10">
        {title}
      </h2>
      <div className="bg-black/50 absolute inset-0"></div>
    </div>
  )
}

export default Banner
