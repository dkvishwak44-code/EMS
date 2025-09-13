import React from 'react'

const Header = ({data,setUser}) => {

  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','');
    setUser('');
    // window.location.reload();
  }
  
  return (
    <div className='flex justify-between px-3'>
       <h1 className='text-2xl font-medium'>Hello , <br /><span className='text-3xl font-semibold'>{data? data.firstName : 'Admin'} 👏</span> </h1>
       <div className='h-full pt-2'>
        <button onClick={logOutUser} className='bg-red-500 px-3 py-1 rounded-sm text-white text-lg font-medium'>Log Out </button>
       </div>
    </div>
  )
}

export default Header
