import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom';

export default function Courses() {
  async function GetCourses() {
    const res = await axios.get("http://localhost:5000/api/courses")
    console.log(res.data);

    return res.data;
  }

  const { isLoading, isError, data, error } = useQuery({
    queryKey: ['Courses'],
    queryFn: GetCourses
  })

  if (isLoading) return <span className="loader"></span>
  if (isError) return <span>Error: {error.message}</span>

  return (
    <>

      <h2 className="text-3xl font-bold mb-5 ps-28 text-gray-800">Courses</h2>
      <div className="grid grid-cols-1 container mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((prod) => (
          <div key={prod._id} className="bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 hover:shadow-lg transition-shadow duration-200">
            <Link to={`/course/${prod._id}`}>
              <div className="w-full h-52 overflow-hidden rounded-t-lg">
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>

            <div className="p-4">
              <h5 className="mb-2 text-lg font-bold text-gray-900 dark:text-white line-clamp-2">
                {prod.title}
              </h5>
              <p className="mb-3 text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                {prod.description || "No description available."}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-blue-700 font-semibold">${prod.price}</span>
                <Link
                  to={`/course/${prod._id}`}
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  Read more →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
