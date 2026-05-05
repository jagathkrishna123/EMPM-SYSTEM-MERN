import React from 'react'
import AdminLayout from './Pages/Admin/AdminLayout'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import { Route, Routes } from 'react-router-dom'
import Employees from './Pages/Admin/Employees'

const App = () => {
  return (
    <>
      {/* <Toaster/> */}
      <Routes>
        <Route path="/admin" element={<AdminLayout/>}>
          <Route index element={<AdminDashboard/>} />
          <Route path="admin-employee" element={<Employees />} />
          {/* <Route path="leave" element={<Leave />} />
          <Route path="payslips" element={<Payslips />} />
          <Route path="settings" element={<Settings />} /> */}
        </Route>

      </Routes>
   
    </>
  )
}

export default App