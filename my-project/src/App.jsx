import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'
import Home from './Pages/Home/Home'

import Background from './Pages/Services/Background';
import About from './Pages/ExplorePages/About/About';
import PublicServe from './Pages/Reviews/PublicServe';
import Contact from './Pages/Contact/Contact';
import PrivateWealth from './Pages/PrivateWealth/PrivateWealth';

import Servants from './Pages/ExplorePages/WhoWeServe/Servants';
import Advisor from './Pages/ExplorePages/AdvisorLocator/Advisor';
import Calculator from './Pages/ExplorePages/Software/Calculator';
import Tram from './Pages/ExplorePages/OurTeam/Tram';
import Education from './Pages/Education/Education';

function App() {

  return (
    <>

      <Routes >
        {/* Default home page */}

        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Background />} />  {/* Serving Those Who Serve */}
        <Route path="/About" element={<About />} /> {/*3*/}
        <Route path="/Reviews" element={<PublicServe />} /> {/* 4 */}
        <Route path="/contact" element={<Contact />} />  {/* 5 */}
        <Route path="/PublicServ-Private-Wealth" element={<PrivateWealth />} /> {/* 6 */}
        <Route path="/Education" element={<Education />} /> {/* 7 */}
        <Route path="/Who-we-serve" element={<Servants />} /> {/* 8 */}
        <Route path="/advisorlocator" element={<Advisor />} /> {/* 9 */}
        <Route path="/software" element={<Calculator />} /> {/* 10 */}
        <Route path="/team" element={<Tram />} /> {/* 11 */}



      </Routes>


    </>
  )
}

export default App
