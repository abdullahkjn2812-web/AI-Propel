import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from './App.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx';
import SignIn from './components/SignIn.jsx';
import SignUp from './components/SignUp.jsx';
import CreateNewPasswordPage from './pages/CreateNewPasswordPage.jsx';
import DashBoardPage from './pages/DashboardPage.jsx';
import PatentResult from './components/PatentResults.jsx';
import LiteratureResult from './components/LiteratureResults.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/auth/signin" element={<SignIn />} />
          <Route path='/auth/signup' element={<SignUp />} />
          <Route path='/auth/reset' element={<ForgotPassword />} />
          <Route path='/new-password' element={<CreateNewPasswordPage />} />
          <Route path='/dashboard' element={<DashBoardPage />} />
          <Route path='/patent-details' element={<PatentResult />} />
          <Route path='/literature-details' element={<LiteratureResult />} />
        </Routes>
      </Router>
    </ThemeProvider>
  </StrictMode>,
)
