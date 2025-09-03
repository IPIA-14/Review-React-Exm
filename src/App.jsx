import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Loguin from './Loguin'
import Home from './Home'

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/loguin" element={<Loguin></Loguin>} />
          <Route path="/home" element={<Home></Home>} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
