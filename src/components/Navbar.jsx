import React from 'react'

const Navbar = () => {

   
  return (
    <div className=' bg-black flex items-center justify-between p-3 pr-50'>
        <h1 className='text-white text-2xl font-bold '>Perfumery</h1>
        <ul className='text-gray-500 flex gap-3 hover:cursor-pointer'>
            <li className=' hover:text-gray-400'>Home |</li>
            <li className=' hover:text-gray-400'>Products |</li>
            <li className=' hover:text-gray-400'>About |</li>
            <li className=' hover:text-gray-400'>Contact </li>
        </ul>
    </div>
  )
}

export default Navbar