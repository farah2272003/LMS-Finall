import { Link, Navigate, useNavigate } from "react-router-dom";
import logo from "/public/logo.svg";
import { useFormik } from "formik";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Usercontext } from "../../Context/UserContext";
import { useContext } from "react";




export default function Login() {
  let { SetUserLogin, SetUsername, SetUserEmail } = useContext(Usercontext)
  let navigate = useNavigate()
async function SubmitForm(val) {
  try {
    let res = await axios.post("http://localhost:5000/login", {
      email: val.email,
      password: val.password
    });
    
    console.log(res);
    toast.success(res.data.message);
    
    localStorage.setItem("userToken", res.data.token);
    localStorage.setItem("UserName", res.data.name);
    localStorage.setItem("UserEmail", res.data.email);
    localStorage.setItem("userId", res.data.userId);
    localStorage.setItem("userRole", res.data.role);
    
    SetUserLogin(res.data.token);
    SetUsername(res.data.name);
    SetUserEmail(res.data.email);
    
    if (val.system === "Admin" && res.data.role === "admin") {
      navigate("/Admin");
    } else if (val.system === "Admin" && res.data.role !== "admin") {
      toast.error("You are not authorized as admin!");
    } else {
      navigate("/");
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "Something went wrong!");
  }
}
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      system: "User",
    },
    onSubmit: SubmitForm
  })
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-8">
        <div className="text-center">
          <img
            src={logo}
            alt="Edu logo"
            className="mx-auto h-12 w-auto"
          />
          <h2 className="mt-5 text-2xl font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>

        <form className="space-y-6" onSubmit={formik.handleSubmit}>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email address
            </label>
            <div className="mt-2">
              <input
                id="email"
                type="email"
                name="email"
                required
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                autoComplete="email"
                className="block w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <div className="text-sm">
                <a
                  href="#"
                  className="font-semibold text-indigo-600 hover:text-indigo-500"
                >
                  Forgot password?
                </a>
              </div>
            </div>
            <div className="mt-2">
              <input
                id="password"
                type="password"
                name="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                required
                autoComplete="current-password"
                className="block w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 sm:text-sm"
              />
            </div>
          </div>
          <div className="flex items-center justify-center gap-5">
            <div className="space-x-1">
              <input type="radio" name="system" id="User" value="User" defaultChecked checked={formik.values.system === "User"}
                onChange={formik.handleChange} />
              <label htmlFor="User" className="text-lg">user</label>
            </div>
            <div className="space-x-1 ">
              <input type="radio" name="system" id="Admin" value="Admin" checked={formik.values.system === "Admin"}
                onChange={formik.handleChange} />
              <label htmlFor="Admin" className="text-lg">admin</label>
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Sign in
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-gray-600">
          Not a member?{" "}
          <Link
            to="/Signup"
            className="font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Sign up
          </Link>
        </p>
      </div>
      <Toaster position="top-right"></Toaster>
    </div>
  );
}
