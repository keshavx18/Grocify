import React from 'react'
import { IoIosArrowForward } from "react-icons/io";

function Footer() {
    return (
        <footer className='bg-zinc-100 w-full py-20'>
            <div className="flex flex-wrap gap-y-10 max-w-[1400px] mx-auto px-10">
                <div className="flex-1 basis-[300px]">
                    <a href="#" className='text-3xl font-bold focus:outline-none'>
                        Gr<span className='text-orange-500 uppercase'>o</span>cify
                    </a>

                    <p className='text-zinc-600 mt-6 max-w-[350px]'>Bred for a high content of beneficial substances.our products are fresh an healthy</p>
                    <p className='text-zinc-800 mt-6'>2025 &copy; All Right Reserved</p>
                </div>

                <ul className='flex-1'>
                    <li>
                        <h5 className='font-bold text-zinc-800 text-2xl'>Compay</h5>
                    </li>
                    <li className='mt-6'>
                        <a href="" className='text-zinc-800 hover:text-orange-500'>About</a>
                    </li>
                    <li className='mt-6'>
                        <a href="" className='text-zinc-800 hover:text-orange-500'>FAQ'S</a>
                    </li>
                </ul>


                <ul className='flex-1'>
                    <li>
                        <h5 className='font-bold text-zinc-800 text-2xl'>Support</h5>
                    </li>
                    <li className='mt-6'>
                        <a href="" className='text-zinc-800 hover:text-orange-500'>Support Center</a>
                    </li>
                    <li className='mt-6'>
                        <a href="" className='text-zinc-800 hover:text-orange-500'>Fedback</a>
                    </li>
                    <li className='mt-6'>
                        <a href="" className='text-zinc-800 hover:text-orange-500'>Contact us</a>
                    </li>
                </ul>


                <div className="flex-1">
                    <h5 className='font-bold text-zinc-800 text-2xl'>Stay Connected</h5>
                    
                    <p className='text-zinc-800 mt-6'>Question or Feedback?<br></br>We'd love to hear from you.</p>
                    
                    <div className="flex bg-white p-1 rounded-lg mt-6">
                        <input className='h-[5vh] px-4 flex-1 focus:outline-none' name="email" type="email" autoComplete='off' placeholder='Email Address..'  />
                        <button className='bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer'><IoIosArrowForward /></button>
                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer
