import React from 'react'
import Heading from '../Heading/Heading.jsx'
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";

const Process = () => {
    const renderSteps = staeps.map(item => {
        return (
            <div className={`flex-1 basis-[300px] ${item.id % 2 === 0 ? 'md:-mt-100' : ''}`}>
                {/* Step No */}
                <span className="flex items-center justify-center md:mx-auto w-18 h-18 text-8xl bg-zinc-800 text-white outline-[3px] outline-offset-7 outline-zinc-800 outline-dotted rounded-full">{item.number}</span>
                {/* Info Div */}
                <div className="flex items-center gap-x-5 md:mt-10 mt-5">
                    {/* Icon */}
                    <span className="flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-13 h-13 rounded-full">{item.icon}</span>
                    <div className="flex-1">
                        <h4 className="font-bold text-2xl text-zinc-800">{item.title}</h4>
                        <p className="text-zinc-600 mt-2 ">{item.para}</p>
                    </div>
                </div>
            </div>
        )
    })
    return (
        <section>
            <div className="max-w-[1400px] mx-auto px-10 py-20">
                <div className="w-fit"><Heading highlight="Our" content="Process" /></div>
                <div className="flex flex-wrap gap-y-16 items-center justify-center md:mt-20 mt-10 md:pt-50">
                    {renderSteps}
                </div>
            </div>
        </section>

    )
}

export default Process


const staeps = [
    {
        id: 1,
        number: <TbCircleNumber1Filled />,
        title: 'Sourcing',
        para: 'It is long establish fact that a reader',
        icon: <PiPlant />
    },
    {
        id: 2,
        number: <TbCircleNumber2Filled />,
        title: 'Manufactureing',
        para: 'It is long establish fact that a reader',
        icon: <PiFactory />
    },
    {
        id: 3,
        number: <TbCircleNumber3Filled />,
        title: 'Quality Control',
        para: 'We ensure top quality in every product.',
        icon: <SlBadge />
    },
    {
        id: 4,
        number: <TbCircleNumber4Filled />,
        title: 'Logistics',
        para: 'Fast and reliable delivery service.',
        icon: <BsTruck />
    },

]