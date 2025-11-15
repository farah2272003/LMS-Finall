import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Student/Navbar/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Student/Home/Home'
import Layout from './Student/Layout/Layout'
import About from './Student/About/About'
import Contact from './Student/Contact/Contact'
import Courses from './Student/Courses/Courses'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Signup from './Register/SignUp/Signup'
import { NotFoundPage } from './components/ui/404-page-not-found'
import Login from './Register/Login/Login'
import Layout2 from './Student/Navbar/Navbar'
import LayoutAdmin from './Admin/Layout/Layout'
import Dashboard from './Admin/Dashboard/Dashboard'
import AddCourses from './Admin/AddCourses/AddCourses'
import CoursesAdmin from './Admin/Courses/Courses'
import Students from './Admin/Students/Students'
import UserContextProvider from './Context/UserContext'
import CourseDetails from './Student/CoursrInfo/CoursrInfo'
import CourseEnrolled from './Student/CourseEnrolled/CourseEnrolled'
import ProtectRoutes from './ProtectRoutes/ProtectRoutes'

function App() {
  const [count, setCount] = useState(0)
  const queryClient = new QueryClient()
  const router = createBrowserRouter([
    {
      path: "/", element: <Layout />, children: [
        { index: true, element: <ProtectRoutes><Home /></ProtectRoutes> },
        { path: "/About", element: <ProtectRoutes><About /> </ProtectRoutes>},
        { path: "/Courses", element: <ProtectRoutes><Courses /></ProtectRoutes> },
        { path: "/course/:id/", element: <ProtectRoutes><CourseDetails /></ProtectRoutes> },
        { path: "/course/:id/enrolled", element: <ProtectRoutes><CourseEnrolled /></ProtectRoutes> },
        { path: "/Contact", element: <ProtectRoutes><Contact /></ProtectRoutes> },
        { path: "*", element: <ProtectRoutes><NotFoundPage /></ProtectRoutes> },
        { path: "/Login", element: <Login /> },
        { path: "/Signup", element: <Signup /> },
      ]
    }
    ,
    {
      path: "/Admin", element: <LayoutAdmin />, children: [
        { index: true, element: <Dashboard /> },
        { path: "AddCourse", element: <AddCourses /> },
        { path: "Courses", element: <CoursesAdmin /> },
        { path: "Students", element: <Students /> },
      ]
    },
  ])

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <UserContextProvider>
          <RouterProvider router={router} />
        </UserContextProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
