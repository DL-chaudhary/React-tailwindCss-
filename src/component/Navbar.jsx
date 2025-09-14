import React from 'react'
const Navbar = () => {
  return (
  
    <>
    <nav className='bg-amber-500 mx-1.5 my-0.5 py-0.5'>
      <h1 className='text-5xl'>HELLOW</h1>
    </nav>
    <div className='h-screen w-screen bg-black flex'>
      <div class='h-full w-6/12 bg-amber-300'>
      <h1 className='text-4xl font-serif mx-20 my-62'>Learn from the<span className='text-green-500'> coolest: <br/>
      coding platform </span>in<br/> Nepal
      </h1>
      <button className='bg-blue-200 mx-10 my-4 text-red-500 hover:bg-amber-500'>Explore here</button>
      </div>
      <div className='h-full w-6/12 bg-black-200'>
      <img src="https://images.pexels.com/photos/1028637/pexels-photo-1028637.jpeg?auto=compress&cs=tinysrgb&w=600"className='h-full w-full object-cover' alt=''/>
      </div>
    </div>
    </>
 
  )
}

export default Navbar