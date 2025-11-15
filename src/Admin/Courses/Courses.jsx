import React from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

export default function CoursesAdmin() {

  async function GetCourses() {
    return await axios.get("http://localhost:5000/api/courses")
  }

  const { isLoading, isError, data, error } = useQuery({
    queryKey: ['Courses'],
    queryFn: GetCourses
  })

  if (isLoading) {
    return <div className='loader'></div>
  }

  if (isError) {
    return <span>Error: {error.message}</span>
  }

  return (
    <>
      <h2 className='text-3xl font-bold italic'>Courses</h2>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-3">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">All Courses</th>
              <th scope="col" className="px-2 py-3">Earnings</th>
              <th scope="col" className="px-2 py-3">Type</th>
            </tr>
          </thead>

          <tbody>
            {data?.data?.map((prod) => (
              <tr key={prod.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="p-4 flex items-center gap-3">
                  <img src={prod.image} className="w-16 md:w-16 max-w-full max-h-full" alt={prod.title} />
                  <p>{prod.title}</p>
                </td>
                <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                  ${prod.price}
                </td>
                <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                  {prod.type}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
