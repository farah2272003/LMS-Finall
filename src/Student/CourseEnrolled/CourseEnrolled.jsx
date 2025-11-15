import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useParams } from "react-router-dom";

export default function CourseEnrolled() {
  const { id } = useParams();

async function GetCourseById() {
  const res = await axios.get(`http://localhost:5000/api/courses/${id}`);
  return res.data;
}


  const { isLoading, isError, data, error } = useQuery({
    queryKey: ["Course", id],
    queryFn: GetCourseById,
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loader"></span>
      </div>
    );

  if (isError)
    return (
      <div className="text-center text-red-600 mt-10">
        Error: {error.message}
      </div>
    );

  if (!data)
    return (
      <div className="text-center text-gray-500 mt-10">
        Course not found.
      </div>
    );

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-4 dark:text-white">
        Course Preview: {data.title}
      </h2>

      {data.video ? (
        <video
          src={data.video}
          controls
          className="w-full rounded-lg shadow-md border border-gray-200 dark:border-gray-700"
        />
      ) : (
        <p className="text-gray-500 dark:text-gray-400">
          No video available for this course.
        </p>
      )}
    </div>
  );
}
