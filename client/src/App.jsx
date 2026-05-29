import React from 'react'
import AdminLayout from './Pages/Admin/AdminLayout'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import { Route, Routes } from 'react-router-dom'
import AddDepartment from './Pages/Admin/AddDepartment'
import AddTeacher from './Pages/Admin/AddTeacher'
import AllTeachers from './Pages/Admin/AllTeachers'
import AddStudent from './Pages/Admin/AddStudent'
import AllStudents from './Pages/Admin/AllStudents'
import StudentLayout from './Pages/Student/StudentLayout'
import StudentDashboard from './Pages/Student/StudentDashboard'
import TeacherDashboard from './Pages/Teacher/TeacherDashboard'
import TeacherLayout from './Pages/Teacher/TeacherLayout'
import Login from './Pages/Auth/Login'
import MyClasses from './Pages/Student/MyClasses'
import SubjectAssignments from './Pages/Student/SubjectAssignments'
import CreateAssignment from './Pages/Teacher/CreateAssignment'
import ViewSubmissions from './Pages/Teacher/ViewSubmissions'
import SubmitAssignment from './Pages/Student/SubmitAssignment'
import TeacherAssignments from './Pages/Teacher/TeacherAssignments'

const App = () => {
  return (
    <>
      {/* <Toaster/> */}
      <Routes>
         <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminLayout/>}>
          <Route index element={<AdminDashboard/>} />
          <Route path="admin-adddepartment" element={<AddDepartment/>} />
          <Route path="admin-addteacher" element={<AddTeacher/>} />
          <Route path="admin-allteachers" element={<AllTeachers/>} />
          <Route path="admin-addstudents" element={<AddStudent/>} />
          <Route path="admin-allstudents" element={<AllStudents/>} />
        </Route>
        <Route path="/student" element={<StudentLayout/>}>
          <Route index element={<StudentDashboard/>} />
          <Route path="myclass" element={<MyClasses/>}/>
          <Route path="subject/:subject" element={<SubjectAssignments />}/>
          <Route path="submit/:id" element={<SubmitAssignment />}// new
/>
        </Route>
        <Route path="/teacher" element={<TeacherLayout/>}>
          <Route index element={<TeacherDashboard/>} />
          <Route path="create-assignment" element={<CreateAssignment />}/>
          <Route path="submissions/:id" element={<ViewSubmissions />}/>
          <Route path="assignments" element={<TeacherAssignments />} // new
/>
        </Route>

      </Routes>
   
    </>
  )
}

export default App