import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-around bg-slate-600 text-white py-4'>
        <div className="logo font-bold text-xl mx-9">iTask</div>
        <ul className="flex gap-8 mx-9">
            <li className='cursor-pointer hover:font-bold' herf="/">Home</li>
            <li className='cursor-pointer hover:font-bold'herf="/">Your Tasks</li>
          
        </ul>
    </nav>
  )
}

export default Navbar