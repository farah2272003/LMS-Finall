import React from 'react'
import logo from "../../../public/logo.svg"
import { Link } from 'react-router-dom'
import { Formik, useFormik } from 'formik'
import * as yup from "yup";
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

let userSchema = yup.object().shape({
  name: yup.string().matches(/^[A-Z][a-zA-Z0-9_-]{3,15}$/, "The name must start with a capital letter and at least 3 characters").required("Name is required"),
  email: yup.string().email("Invalid email format").matches(/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/, "Invalid Email").required("Email is required"),
  password: yup.string().matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, "password at least 8 , numbers , characters(A) and Symbols").required("Password is required"),
  repassword: yup.string().oneOf([yup.ref("password")], "Passwords must match").required("Please confirm your password"),
})



async function SubmitForm(val){
  try{
    let res = await axios.post("http://localhost:5000/register" , val)
    toast.success(res.data.message);
  }catch(err){
    toast.error(err.response?.data?.message || "Something went wrong!") 
  }
  
}

export default function Signup() {

    const formik = useFormik({
      initialValues: {
        name: "",
        email: "",
        password: "",
        repassword: "",
      },
      validationSchema: userSchema,
      onSubmit: SubmitForm
    })
  return(
    <>
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 bg-gray-50">

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-1/3 bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img src={logo} alt="Edu logo" className="mx-auto h-12 w-auto drop-shadow-md" />
          <h2 className="mt-5 text-center text-2xl font-bold tracking-tight text-gray-900">
            Create your account
          </h2>
        </div>
        <form className="space-y-5" onSubmit={formik.handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-900">
              Name
            </label>
            <div className="mt-2">
              <input
                id="name"
                type="text"
                name="name"
                required
                autoComplete="name"
                placeholder="Enter your full name"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.name}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 sm:text-sm"
              />
              {formik.touched.name && formik.errors.name && (
                <div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                  <span class="font-medium">{formik.errors.name}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-900">
              Email address
            </label>
            <div className="mt-2">
              <input
                id="email"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="example@mail.com"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.email}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 sm:text-sm"
              />
              {formik.touched.email && formik.errors.email && (
                <div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                  <span class="font-medium">{formik.errors.email}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-900">
              Password
            </label>
            <div className="mt-2">
              <input
                id="password"
                type="password"
                name="password"
                required
                autoComplete="new-password"
                placeholder="••••••••"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.password}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 sm:text-sm"
              />
              {formik.touched.password && formik.errors.password && (
                <div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                  <span class="font-medium">{formik.errors.password}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="RePassword" className="block text-sm font-medium text-gray-900">
              Confirm Password
            </label>
            <div className="mt-2">
              <input
                id="RePassword"
                name="repassword"
                type="password"
                placeholder="••••••••"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.repassword}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 sm:text-sm"
              />
              {formik.touched.repassword && formik.errors.repassword && (
                <div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                  <span class="font-medium">{formik.errors.repassword}</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 transition-all"
            >
              Sign up
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          Already have an account?
          <Link to={"/Login"} className="font-semibold text-indigo-600 hover:text-indigo-500 ml-1">
            Login
          </Link>
        </p>
      </div>
    </div>
    <Toaster position='top-right'/>

    </>
  )
}
