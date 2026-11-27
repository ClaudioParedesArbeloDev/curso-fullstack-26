import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route} from 'react-router-dom'

import Home from './pages/home'
import ProductDetail from './pages/productDetail'
import Admin from './pages/admin'
import ProductForm from './pages/productForm'

import './index.css'


createRoot(document.getElementById('root')).render(

  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/product/:id' element={<ProductDetail/>} />
        <Route path='/admin' element={<Admin/>} />
        <Route path='/admin/new' element={<ProductForm/>} />
        <Route path='/admin/edit/:id' element={<ProductForm/>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
