import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './pages/footer/Footer'
import Header from './pages/header/Header'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import LuxuriousElixir from './pages/LuxuriousElixir'

function App() {

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path='/' element={<HomePage />}></Route>
          <Route path='/products' element={<ProductsPage />}></Route>
          <Route path='/luxuriouselixir' element={<LuxuriousElixir/>}></Route>
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
