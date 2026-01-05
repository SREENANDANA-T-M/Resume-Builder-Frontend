import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import ResumeGenerator from './pages/ResumeGenerator'
import Form from './pages/Form'
import History from './pages/History'
import Pnf from './pages/Pnf'
import Footer from './components/Footer'

function App() {
  

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/resume' element={<ResumeGenerator />} />
        <Route path='/form' element={<Form />} />
        <Route path='/history' element={<History />} />
        <Route path='/*' element={<Pnf />} />
      </Routes>
      <Footer />

    </>
  )
}

export default App
