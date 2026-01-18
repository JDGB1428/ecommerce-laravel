import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import Router from './assets/router/router'
import { KioskProvider } from './assets/context/KioskProvider'
import { StrictMode } from 'react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <KioskProvider>
      <RouterProvider router={Router}/>
    </KioskProvider>
  </StrictMode>
)
