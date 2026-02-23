import React from 'react'
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import Brands from '../components/Brands'
import PainPoints from '../components/PainPoints'
import BlueprintOffer from '../components/BlueprintOffer'
import Authority from '../components/Authority'
import Consultation from '../components/Consultation'
import Faq from '../components/Faq'
import Form from '../components/Form'
import BookConsultation from '../components/BookConsultation'
import Footer from '../components/Footer'
const Home = () => {
  return (
<>
<Navbar/>
<Hero/>
{/* <Brands/> */}
<PainPoints/>
<Consultation/>
<BlueprintOffer/>
<Authority/>
<BookConsultation/>
<Footer/>
</>
  )
}

export default Home