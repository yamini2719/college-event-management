import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/login'
import StudentLogin from './pages/StudentLogin'
import StaffLogin from './pages/StaffLogin'
import AdminLogin from './pages/AdminLogin'

import Dashboard from './Dashboard'
import CreateEvent from './pages/CreateEvent'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/student-login" element={<StudentLogin />} />

        <Route path="/staff-login" element={<StaffLogin />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/create-event" element={<CreateEvent />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App