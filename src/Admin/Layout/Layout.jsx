import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../Sidebar/Sidebar'
import NavAdmin from '../Navbar/Navbar'

export default function LayoutAdmin() {
  return (
    <>
      <NavAdmin />
      <div className="p-4 sm:ml-64 bg-gray-50">
        <div className="p-4  mt-14 ">
          <Outlet />

        </div>
      </div>
      <Sidebar />
    </>
  )
}
