import React, { useState } from 'react'
import logo from '/assets/images/shared/logo.svg'

const Header = ({isStartClicked, toggleButtonSlider}) => {
  

  return (
    <div className=''>
        <div className='flex items-center justify-between m-10'>
            <div className='max-w-[113px] max-h-[32px] lg:max-w-none lg:max-h-none'>
                <img src={logo} alt="" />
            </div>
            
            <div>
                <button onClick={toggleButtonSlider} className='font-libre text-grey400 text-[9px] font-bold sm:font-normal sm:text-[12px] tracking-wider cursor-pointer hover:text-black'>{isStartClicked ? 'STOP SLIDESHOW' : 'START SLIDESHOW'}</button>
            </div>

        </div>
      <hr className='lg:m-10 mb-0 text-grey150' />
    </div>
  )
}

export default Header
