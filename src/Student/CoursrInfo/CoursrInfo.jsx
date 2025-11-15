import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

export default function CourseDetails() {
    const loggedInUser = localStorage.getItem("userId");
    console.log(loggedInUser);
    
    const { id } = useParams();
    const navigate = useNavigate();

    async function GetCourseById() {
        const res = await axios.get(`http://localhost:5000/api/courses/${id}`);
        return res.data;
    }

    const { isLoading, isError, data, error } = useQuery({
        queryKey: ["Course", id],
        queryFn: GetCourseById,
    });

    if (isLoading) return <div className="flex justify-center items-center h-screen"><span className="loader"></span></div>;
    if (isError) return <div className="text-center text-red-600 mt-10">Error: {error.message}</div>;
    if (!data) return <div className="text-center text-gray-500 mt-10">Course not found.</div>;

    const handleEnroll = async () => {
        try {
            if (!loggedInUser) {
                toast.error("You must be logged in to enroll!");
                return;
            }
            await axios.post("http://localhost:5000/api/enroll", {
                userId: loggedInUser,
                courseId: data._id,
            });

            toast.success("Enrolled Successfully");

            setTimeout(() => navigate(`/course/${id}/enrolled`), 1000);
        } catch (err) {
            toast.error(err.response?.data?.message || "Enrollment failed");
        }
        
        
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center py-10 px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
            >
                <div className="relative">
                    <img src={data.image} alt={data.title} className="w-full h-80 object-cover" />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                        <h1 className="text-4xl font-bold text-white drop-shadow-lg">{data.title}</h1>
                    </div>
                </div>

                <div className="p-8 pt-0">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">{data.description}</p>

                    <div className="flex flex-wrap justify-between items-center mb-6">
                        <div>
                            <span className="text-3xl font-semibold text-blue-600 dark:text-blue-400">${data.price}</span>
                            <span className="ml-3 text-sm px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300">{data.type}</span>
                        </div>

                        <button
                            onClick={handleEnroll}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
                        >
                            Enroll Now
                        </button>

                        <Toaster />
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                        <h2 className="text-2xl font-semibold mb-4 dark:text-white">What You’ll Learn</h2>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
                            <li className="flex items-center gap-2">✅ Understand {data.title} fundamentals</li>
                            <li className="flex items-center gap-2">✅ Apply {data.type} techniques in real projects</li>
                            <li className="flex items-center gap-2">✅ Work on practical exercises</li>
                            <li className="flex items-center gap-2">✅ Get a course completion certificate</li>
                        </ul>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
