import React from 'react';
import galleriaData from '../data/data.json';

const Showroom = ({isSlideOn}) => {

  return (
    !isSlideOn && (
      <div className='columns-1 sm:columns-2 md:columns-3 lg:columns-4 mx-10 font-libre'>
      {galleriaData.map((picture, index) => (
        <div key={index} className="relative mb-5 pt-5 shadow-custom cursor-pointer"> {/* Kontener dla każdego elementu */}
          <img 
            src={picture.images.thumbnail} 
            alt={picture.name} 
            className="w-full"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent hover:bg-gradient-to-t hover:inset-0 hover:from-black/70 hover:to-white/30"></div>
          <div className="absolute bottom-10 left-8">
            <h2 className='text-[24px] text-white font-normal leading-7'>{picture.name}</h2>
            <p className='text-[13px] font-extralight text-grey400 pt-1'>{picture.artist.name}</p>
          </div>
        </div>
      ))}
    </div>
    )
  );
};

export default Showroom;

