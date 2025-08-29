import React, { useEffect, useState } from 'react'
import { IoHeart } from "react-icons/io5";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import { TbMenu3 } from "react-icons/tb";
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [showMenu,setShowMenu] = useState(false);
    const [isScrolled,setIsScrolled] = useState(false);

    const toogleMenu = (()=>{
        setShowMenu(!showMenu);
    })

    useEffect(()=>{
        const handleScroll = ()=>{
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll",handleScroll)
        return()=>window.removeEventListener("scroll",handleScroll)
    },[])

    return (
        <div>
            <header className={`bg-white  fixed top-0 right-0 left-0 z-50 ${isScrolled ? 'shadow-lg' : ''}`}>
                <nav className='max-w-[1400px] mx-auto md:h-[14vh] h-[12vh] flex justify-between items-center px-10'>
                    {/* Logo */}
                    <Link to="/ " className='text-3xl font-bold focus:outline-none'>
                        Gr<span className='text-orange-500 uppercase'>o</span>cify
                    </Link>    

                    {/* DeskTop Menu */}
                    <div className="md:flex items-center gap-15 hidden">
                        <a href="" className='font-semibold tracking-wider text-orange-500'>Home</a>
                        <a href="" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
                        <a href="" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                        <a href="" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a>
                    </div>

                    {/* Nav Action Bar */}
                    <div className="flex items-center gap-5">
                        {/* Input Field */}
                        <div className="md:flex items-center  p-1 rounded-full border-2 border-orange-500 hidden">
                            <input className='focus:outline-none px-2' type="text" name='text' id='text' placeholder='Search...' autoComplete='off' />
                            <button className='text-xl bg-gradient-to-b from-red-600 to-orange-500 rounded-full text-white w-8 h-8 flex items-center justify-center'>
                                <IoSearch />
                            </button>
                        </div>
                        <a href="" className='text-zinc-800 text-2xl'>
                            <IoHeart />
                        </a>
                        <a href="" className='text-zinc-800 text-2xl'>
                            <HiMiniShoppingBag />
                        </a>
                        {/* Hamburger */}
                        <a href="#" onClick={toogleMenu}  className='text-2xl text-zinc-800 md:hidden'>
                            {showMenu ? <TbMenu3 />: <IoMdMenu/>}
                        </a>
                    </div>
                    {/* Mobile Menu */}
                    <div className={`flex flex-col items-center gap-y-12 bg-orange-500/15 backdrop-blur-xl rounded-xl p-10 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 shadow-xl ${showMenu ? 'left-1/2' : ""}`}>
                        <a href="" className='font-semibold tracking-wider text-orange-500'>Home</a>
                        <a href="" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
                        <a href="" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                        <a href="" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a>
                        
                        <div className="flex items-center p-1 rounded-full border-2 border-orange-500">
                            <input className='focus:outline-none px-2' type="text" name='text' id='text' placeholder='Search...' autoComplete='off' />
                            <button className='text-xl bg-gradient-to-b from-red-600 to-orange-500 rounded-full text-white w-8 h-8 flex items-center justify-center'>
                                <IoSearch />
                            </button>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default Navbar
