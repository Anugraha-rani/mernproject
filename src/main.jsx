import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
  <GoogleOAuthProvider clientId='249488368721-0elj42l4469eei34kggmm53jon52hap3.apps.googleusercontent.com'><App /></GoogleOAuthProvider>  
    </BrowserRouter>
  </StrictMode>,
)
