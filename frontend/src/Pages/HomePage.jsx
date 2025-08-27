import Footer from "../components/Footer"
import NavBar from "../components/NavBar"
import Hero from "../components/Hero"

const HopePage = () => {
  return (
    <div>
    <NavBar/>
    <div className="container mx-auto overflow-hidden p-4">
     <Hero/>
    </div>
    <Footer/>
    </div>
  )
}

export default HopePage
