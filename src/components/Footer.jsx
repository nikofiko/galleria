import React from 'react'
import back from '/assets/images/shared/icon-back-button.svg'
import forward from '/assets/images/shared/icon-next-button.svg'
import galleriaData from '../data/data.json';

const Footer = ({isSlideOn, next, previous, currentSlide}) => {
  return (
    isSlideOn && (
      <div className='mt-100 sm:mt-60 mb-4 lg:mb-0 lg:mt-24 font-libre'>
        <hr />
      <div className='flex justify-between items-center px-10 pt-6'>
        <div className=''>
            <h2 className='text-[18px]'>{galleriaData[currentSlide].name}</h2>
            <p className='text-[13px]'>{galleriaData[currentSlide].artist.name}</p>
        </div>
        <div className='flex gap-10'>
          <button onClick={previous} className='cursor-pointer'>
            <img src={back} alt="" />
          </button>
          <button onClick={next} className='cursor-pointer'>
            <img src={forward} alt="" />
          </button>
        </div>
      </div>
      
    </div>
    )
    
  )
}

export default Footer
