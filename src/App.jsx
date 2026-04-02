import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RestaurantHero from './Components/Home'
import Header from './Components/Header'
import MenuSection from './Components/Menu'
import Testimonials from './Components/Testimonial'
import CTASection from './Components/CtaAction'
import OffersSection from './Components/Offers'
import Footer from './Components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
<RestaurantHero/>
<MenuSection/>
<Testimonials/>
<OffersSection/>
<CTASection/>
<Footer/>
    </>
  )
}

export default App
