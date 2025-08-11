import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
      <div className="mycontainer flex justify-between w-[75vw] items-center px-4 py-5 h-[52px]">
        <div className="logo font-bold text-white text-2xl">
          <span className="text-green-500">&lt;</span>
          Pass
          <span className="text-green-500">OP&gt;</span>
        </div>

        <button className='flex justify-center items-center bg-green-800 my-5 mx-2 p-1 rounded-full ring-white ring-1'>
          <img className='rounded-full invert w-8 p-1' src="/Icons/Github.png" alt="Github Logo" />
          <span className='font-bold px-2'>Github</span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
