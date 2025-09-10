import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
import {  RouterProvider } from 'react-router-dom'
import routers from './routes'
import "./style.css"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <BrowserRouter>
        <App />
    </BrowserRouter> */}
    
    <RouterProvider router={routers}/>
  </StrictMode>,
)
