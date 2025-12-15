
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import Navbar from './Components/Navigation/Navbar'
import FullNavbar from './Components/Navigation/FullNavbar'

const App = () => {
  return (
    <div >
      <Navbar />
      <FullNavbar />
      <Routes >
        <Route path="/" element={<Home />} />
        <Route path="/agence" element={<Agence />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
  )
}

export default App