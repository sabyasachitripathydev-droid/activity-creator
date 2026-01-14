import './App.css'
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { Login } from './pages/Login';
import { Registration } from './pages/Registration';
import { Dashboard } from './pages/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import { CreateActivity } from './pages/CreateActivity';
function App() {
  return <BrowserRouter>
    <Routes>
      <Route path='/' element={<Registration/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}></Route>
      <Route path='/activity' element={<ProtectedRoute><CreateActivity/></ProtectedRoute>}></Route>
    </Routes>    
  </BrowserRouter>  
}

export default App
