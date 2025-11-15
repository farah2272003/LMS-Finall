import React, { useContext } from 'react'
import { ArrowUpIcon, BookA } from "lucide-react"
import { Link, NavLink } from 'react-router-dom'
import img from "/public/profile-picture-5.webp"
import { Usercontext } from '../../Context/UserContext'
export default function Layout2() {
  let { userLogin, SetUserLogin, username, SetUsername, userEmail, SetUserEmail } = useContext(Usercontext)
  function LogOut() {
    localStorage.removeItem("userToken");
    SetUserLogin(null)
    localStorage.removeItem("UserName");
    SetUsername(null)
    localStorage.removeItem("UserEmail");
    SetUserEmail(null)
  }
  return (
    <>


      <nav className="bg-white dark:bg-gray-900 fixed right-0 z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600 shadow-md">
        <div className="container flex flex-wrap items-center justify-between mx-auto p-4">
          <a href="" className="flex items-center space-x-3 rtl:space-x-reverse">
            <BookA />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">LMS Education</span>
          </a>
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">

            <div>
              <button id="dropdownUserAvatarButton" data-dropdown-toggle="dropdownAvatar" className="flex text-sm bg-gray-800 rounded-full md:me-0 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600" type="button">
                <span className="sr-only">Open user menu</span>
                <img className="w-8 h-8 rounded-full" src={img} alt="user photo" />
              </button>

              {/* Dropdown menu */}
              <div id="dropdownAvatar" className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 dark:divide-gray-600">
                <div className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                  <div>{username}</div>
                  <div className="font-medium truncate">{userEmail}</div>
                </div>
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownUserAvatarButton">


                </ul>
                <div className="py-2" onClick={LogOut}>
                  <Link to={"/Login"} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Sign out</Link>
                </div>
              </div>
            </div>


            <button data-collapse-toggle="navbar-sticky" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-sticky" aria-expanded="false">
              <span className="sr-only">Open main menu</span>
              <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h15M1 7h15M1 13h15" />
              </svg>
            </button>
          </div>
          <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
            <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
              {userLogin !== null ? <>
                <li>
                  <NavLink to={"/"} className="block py-2 px-3 text-gray-900  rounded-sm md:bg-transparent md:p-0 " aria-current="page">Home</NavLink>
                </li>
                <li>
                  <NavLink to={"/About"} className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">About</NavLink>
                </li>
                <li>
                  <NavLink to={"/Courses"} className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Courses</NavLink>
                </li>
                <li>
                  <NavLink to={"/Contact"} className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Contact</NavLink>
                </li>

              </> : null}

            </ul>
          </div>
        </div>
      </nav>

    </>
  )
}
