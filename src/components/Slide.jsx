import React, { useState } from 'react'
import galleriaData from '../data/data.json';
import zoomIcon from '/assets/images/shared/icon-view-image.svg'

const Slide = ({isSlideOn, currentSlide}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  return (
    isSlideOn && (
        <div className='flex flex-col lg:flex-row pl-4 lg:px-10 font-libre mt-24 lg:justify-between items-center sm:items-start'>
        <div className='min-w-[327px] max-h-[280px] sm:max-w-[475px] sm:max-h-[560px] w-1/2 relative'>
            <img className='hidden sm:min-w-[475px] sm:block' src={galleriaData[currentSlide].images.hero.large} alt="" />
            <img className=' sm:hidden' src={galleriaData[currentSlide].images.hero.small} alt="" />

            <div className='py-[23px] pl-[24px] pr-[70px] sm:py-0 sm:pr-0 sm:pl-[65px] sm:pb-[64px] absolute -bottom-[55px] sm:bottom-auto sm:top-0 sm:-right-[150px] lg:-right-50 z-10 bg-white'>
                <div>
                    <h2 className='text-[24px] sm:text-[56px] max-w-[200px] sm:max-w-[300px] sm:leading-14'>{galleriaData[currentSlide].name}</h2>
                    <p className='text-grey400 text-[15px] pt-4'>{galleriaData[currentSlide].artist.name}</p>
                </div>
            </div>

            <div className='bg-black max-h-[44px] max-w-[152px] absolute top-4 left-4 sm:top-auto sm:bottom-4 sm:left-4'>
                <button onClick={toggleModal} className='cursor-pointer text-white text-[11px] flex items-center gap-3.5 py-3.5 px-[15.5px] tracking-widest'><img src={zoomIcon} alt="" />VIEW IMAGE</button>
            </div>

            <div className='max-w-16 max-h-16 sm:max-w-none sm:max-h-none absolute -bottom-[119px] left-4 sm:left-auto sm:bottom-auto sm:top-[254px] sm:-right-[280px] lg:-bottom-[64px] lg:-right-[153px] lg:top-[500px]'>
                <img src={galleriaData[currentSlide].artist.image} alt="" />
            </div>

        </div>
        
        <div className='min-w-[327px] sm:min-w-0 lg:max-w-[475px] relative mt-[64px]'>
            <h1 className='pl-26 sm:pl-0 text-[100px] sm:text-[200px] text-grey100 leading-[100px] pt-[64px] lg:pt-0'>{galleriaData[currentSlide].year}</h1>
            <div className='absolute top-31 sm:left-[100px] sm:top-[60px]'>
                <p className='text-grey400 text-[14px] leading-7 sm:min-w-[457px] lg:min-w-0 lg:max-w-[350px] '>{galleriaData[currentSlide].description}</p>
                <div className='mb-[56px]'>
                    <button  className='text-[9px] mt-[40px] lg:mt-[108px] font-libre text-grey400 tracking-wider cursor-pointer hover:text-black'>GO TO SOURCE</button>
                </div>
            </div>
        </div>

        {/* modal */}
        {isModalOpen && (
            <div className='fixed flex items-center justify-center inset-0 z-50 bg-red'>
                <img src={galleriaData[currentSlide].images.gallery} alt="" />
                <div
                    style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    cursor: 'pointer',
                    zIndex: -10
                    }}
                    onClick={toggleModal}
                />
            </div>
        )}
        
    </div>
    )
    
  )
}

export default Slide
