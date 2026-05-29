import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import DepartmentProvider from './context/DepartmentContext.jsx'

createRoot(document.getElementById('root')).render(
  <DepartmentProvider> 
  <BrowserRouter>
    <App />
  </BrowserRouter>,
   </DepartmentProvider>
)
