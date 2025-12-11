import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Farmer from './Farmer'
import FarmLand from './FarmLand'

const App = () => {
  return (
    <div>
      <Router>

        <nav className="m-10 p-3 flex space-x-6">
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          <Link to='/contact'>Contact</Link>
          <Link to='/farmland'>Farmland</Link>
        </nav>

        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/about' element={<About />} ></Route>
          <Route path='/contact' element={<Contact />}></Route>
          <Route path='/farmer/:id' element={<Farmer />}></Route>
          <Route path='/farmland' element={<FarmLand />}></Route>
        </Routes>
      </Router>
    </div>
  )
}

export default App
