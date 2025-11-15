import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Students() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEnrollments() {
      try {
        const res = await axios.get("http://localhost:5000/api/enrollments");
        setEnrollments(res.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch enrollments");
        setLoading(false);
        console.error(err);
      }
    }
    fetchEnrollments();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-3">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">#</th>
            <th scope="col" className="px-6 py-3">Student Name</th>
            <th scope="col" className="px-6 py-3">Course Title</th>
            <th scope="col" className="px-6 py-3">Date</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map((enroll, index) => (
            <tr
              key={enroll._id}
              className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <td className="p-6 flex items-center gap-3">{index + 1}</td>
              <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                {enroll.userId?.name || "Unknown"}
              </td>
              <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                {enroll.courseId?.title || "Unknown"}
              </td>
              <td className="px-6 py-4">
                {new Date(enroll.createdAt).toLocaleDateString() || "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
