import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex justify-center items-center gap-5'>
      <Link className='lg:text-[5vw] sm:text-[5vw] text-[30px] hover:border-[#d3fd50] hover:text-[#d3fd50] uppercase border-4 rounded-full border-white px-3' to="/projects"> Projects</Link>
      <Link className='lg:text-[5vw] sm:text-[5vw] text-[30px] hover:border-[#d3fd50] hover:text-[#d3fd50] uppercase border-4 rounded-full border-white px-3' to="/agence"> Agence</Link>
    </div>
  )
}

export default HomeBottomText