import Login from './pages/login/login'
import SignUp from './pages/signup/SignUp'
import Home from './pages/home/Home'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast';
import { useAuthContext } from './context/authContext.jsx';

function App() {
  const { user } = useAuthContext();
  return (
    <>
      <div className="p-4 h-screen flex items-center justify-center">
        <Routes>
          <Route path='/' element={user ? <Home /> : <Navigate to="/login" /> } />
          <Route path='/signup' element={user ? <Navigate to="/" /> : <SignUp /> } />
          <Route path='/login' element={user ? <Navigate to="/" /> : <Login /> } />
        </Routes>
        <Toaster />
      </div>
    </>
  )
}

export default App
