import { useState } from 'react'
import {
    BrowserRouter as Router,
    Routes, 
    Route,

} from 'react-router-dom'
import './App.css'
import store from './store/store'
import LoginPage from './Page/LoginPage'
import MapPage from './Page/MapPage'
function App() {
 
  return (
    
     <Router>
        <Routes>
          <Route path="/" element={<LoginPage/>} />
          <Route path="/map" element={<MapPage/>} />
        </Routes>
     </Router>
  )
}

export default App
