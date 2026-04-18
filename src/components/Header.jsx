import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo.svg';
import { IoClose, IoMenu } from "react-icons/io5";

const Header = () => {

  const navItems = [
    {name: 'About', link: '/about'},
    {name: 'Features', link: '/features'},
    {name: 'Pricing', link: '/pricing'},
    {name: 'Testimonials', link: '/testimonials'},
    {name: 'Help', link: '/help'},
  ]

  const [menu, setMenu] = useState(false);

  const handleMenu = () => {
    setMenu(!menu);
  }

  return (
    <>
      <div className='flex items-center justify-between max-w-[1220px] mx-auto h-[100px] px-[20px] lg:px-0'>
          <Link to='/'>
            <img src={Logo} alt="logo" />
          </Link>
          <nav className='hidden sm:flex gap-6'>
            {navItems.map((items, index) => (
              <Link to={items.link}>{items.name}</Link>
            ))}
          </nav>
          <div className='hidden lg:flex items-center gap-6'>
            <Link to='javascript:vodi(0)'>Sign In</Link>
            <Link to='javascript:vodi(0)' className='py-2 cursor-pointer px-6 rounded-[100px] text-[#F53855] border border-[#F53855]'>Sign Up</Link>
          </div>
          <div className='block sm:hidden text-3xl' onClick={handleMenu}>
            {menu ? <IoClose /> : <IoMenu />}
          </div>
          <nav className={`sm:hidden absolute flex flex-col gap-6 bg-[#f1f1f1] px-[20px] py-[40px] top-[90px] w-full left-0 ease-in-out duration-500 ${menu ? 'left-0' : 'left-220'}`}>
            {navItems.map((items, index) => ( 
              <Link onClick={handleMenu} to={items.link}>{items.name}</Link>
            ))}
          </nav>
      </div>
    </>
  )
}

export default Header