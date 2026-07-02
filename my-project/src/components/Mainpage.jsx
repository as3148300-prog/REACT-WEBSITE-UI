import React from 'react'
import image from "../assets/img.jpg"
const Mainpage = () => {
  return (
    <div className='h-screen w-screen bg-[#FFFFFF]'>
       <div className='h-full w-full fixed flex justify-center  items-end '>
        <img className='object-cover h-[80%] scale-120 ' src={image} alt="" />
       </div>
    </div>
  )
}

export default Mainpage
