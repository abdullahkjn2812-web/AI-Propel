import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Auth from './pages/Auth.jsx'
import App from './App.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/auth" element={<Auth />} />
        <Route path='/reset' element={<ForgotPassword />} />
      </Routes>
    </Router>
  </StrictMode>,
)
