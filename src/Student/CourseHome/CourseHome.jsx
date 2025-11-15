import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import { Link } from "react-router-dom";

export default function CourseHome() {
  async function GetAllCourses() {
    const res = await axios.get("http://localhost:5000/api/courses");
    return res.data;
  }

  const { data: courses = [], isLoading, isError } = useQuery({
    queryKey: ["courses"],
    queryFn: GetAllCourses,
  });

  if (isLoading)
    return (
      <div className="flex justify-center py-20">
        <span className="loader"></span>
      </div>
    );

  if (isError)
    return (
      <div className="text-center text-red-600 mt-10">
        Failed to load courses.
      </div>
    );

  const webCourses = courses.filter(
    (course) => course.type?.toLowerCase() === "web"
  );
  const cyberCourses = courses.filter(
    (course) => course.type?.toLowerCase() === "cybersecurity"
  );
  const aiCourses = courses.filter(
    (course) => course.type?.toLowerCase() === "ai"
  );

const CourseCard = ({ course }) => (
  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all">
    <img
      className="w-full h-96 object-cover"
      src={course.image}
      alt={course.title}
    />
    <div className="p-5">
      <h5 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
        {course.title}
      </h5>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
        {course.description}
      </p>
      <Link
        to={`/Course/${course._id}`}
        className="inline-block px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
      >
        Enroll Now
      </Link>
    </div>
  </div>
);


  return (
    <div className="container mx-auto py-16">
      <div className="text-center mb-8">
        <h2 className="font-bold text-3xl mb-2">Most Popular Courses</h2>
        <p className="text-muted-foreground">
          Learn new skills and upgrade your career with our best courses.
        </p>
      </div>

      <Tabs defaultValue="web" className="w-full">
        <TabsList className="flex justify-center gap-8 mb-8">
          <TabsTrigger value="web">Web</TabsTrigger>
          <TabsTrigger value="cybersecurity">Cyber Security</TabsTrigger>
          <TabsTrigger value="ai">AI</TabsTrigger>
        </TabsList>

        <TabsContent value="web">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {webCourses.length > 0 ? (
              webCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No Web courses available.
              </p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="cybersecurity">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {cyberCourses.length > 0 ? (
              cyberCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No Cybersecurity courses available.
              </p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="ai">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {aiCourses.length > 0 ? (
              aiCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No AI courses available.
              </p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
