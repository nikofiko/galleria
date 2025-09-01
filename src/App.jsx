import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Showroom from './components/Showroom'
import Slide from './components/Slide'
import Footer from './components/Footer'

function App() {
  const [showSlideshow, setShowSlideshow] = useState(false);
  const [slideCounter, setSlideCounter] = useState(0)

  const toggleButton = () => {
    setShowSlideshow(!showSlideshow);
  };

  const previousSlide = () => {
    setSlideCounter(prev => Math.max(0, prev - 1));
  };

  const nextSlide = () => {
    setSlideCounter(prev => Math.min(14, prev + 1));
  };


  return (
    <>
      <Header isStartClicked={showSlideshow} toggleButtonSlider={toggleButton}/>
      <Showroom isSlideOn={showSlideshow}/>
      <Slide isSlideOn={showSlideshow} currentSlide={slideCounter}/>
      <Footer isSlideOn={showSlideshow} next={nextSlide} previous={previousSlide} currentSlide={slideCounter}/>
    </>
  )
}

export default App
