import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import{BrowserRouter,Routes,Route}from 'react-router-dom'
import page1 from './page1.jsx'
import page2 from './page 2.jsx'

createRoot(document.grtElementByid('rot')).render(
  <BrowserRouter>
  <Routes>
    <Route path="/page1" element=<Page1/> />
    <Route path='/page2' element=<Page2/> />
  </Routes>
  </BrowserRouter>

  <Routes
  <Route path>="/Page1"element=Page1/> />
  <Route path>='/Page2'element=Page2/> />
    <Route path>='/Page3'element=Page3/> />
  </Router>
)


)
