import axios from 'axios';
import { ArrowDown, ArrowUp, Box, Star, Users, Wallet } from 'lucide-react'
import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';

export default function Dashboard() {
    const [enrollments, setEnrollments] = useState([]);

   useEffect(() => {
    const fetchEnrollments = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/enrollments");
            setEnrollments(res.data);
            console.log(res.data);
            
        } catch (err) {
            console.log(err);
        }
    };
    fetchEnrollments();
}, []);
    return (
        <>
            <div className="grid grid-cols-12 justify-center gap-5">
                <div className="col-span-3  max-sm:col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="card  shadow p-2 rounded-xl ps-6 pt-6 pe-6 pb-6">
                        <div className="icon p-2 mb-3 inline-block shadow bg-[#f2f4f7]">
                            <Users size={25} />
                        </div>
                        <h2 className='mb-1'>Customers</h2>
                        <div className="flex items-center justify-between">
                            <h3 className='font-bold text-2xl'>3.782</h3>
                            <p className='text-[#1ca15d] bg-[#ecfdf3] p-1 rounded-xl flex items-center gap-1 '><ArrowUp size={17} />11.01%</p>
                        </div>
                    </div>
                </div>
                <div className="col-span-3 max-sm:col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="card  shadow p-2 rounded-xl ps-6 pt-6 pe-6 pb-6">
                        <div className="icon p-2 mb-3 inline-block shadow bg-gray-100">
                            <Box size={25} />
                        </div>
                        <h2 className='mb-1'>Courses</h2>
                        <div className="flex items-center justify-between">
                            <h3 className='font-bold text-2xl'>10</h3>
                            <p className='text-red-400 bg-[#fef3f2] p-1 rounded-xl flex items-center gap-1 '><ArrowDown size={17} />9.05%</p>
                        </div>
                    </div>
                </div>
                <div className="col-span-3 max-sm:col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="card  shadow p-2 rounded-xl ps-6 pt-6 pe-6 pb-6">
                        <div className="icon p-2 mb-3 inline-block shadow bg-gray-100">
                            <Star size={25} />
                        </div>
                        <h2 className='mb-1'>Avg. Client Rating</h2>
                        <div className="flex items-center justify-between">
                            <h3 className='font-bold text-2xl'>4.8/5</h3>
                            <p className='text-[#1ca15d] bg-[#ecfdf3] p-1 rounded-xl flex items-center gap-1 '><ArrowUp size={17} />12%</p>

                        </div>
                    </div>
                </div>
                <div className="col-span-3 max-sm:col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="card  shadow p-2 rounded-xl ps-6 pt-6 pe-6 pb-6">
                        <div className="icon p-2 mb-3 inline-block shadow bg-gray-100">
                            <Wallet size={25} />
                        </div>
                        <h2 className='mb-1'>Wallet</h2>
                        <div className="flex items-center justify-between">
                            <h3 className='font-bold text-2xl'>$707.38</h3>
                            <p className='text-[#1ca15d] bg-[#ecfdf3] p-1 rounded-xl flex items-center gap-1 '><ArrowUp size={17} />20%</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-3">
                <div className="">
                    <h2 className='font-bold'>Latest Enrolments</h2>
                </div>


                <div className="w-full overflow-x-auto shadow-md sm:rounded-lg mt-2">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-black text-lg">
                                    #
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Student Name
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Course Title
                                </th>

                            </tr>
                        </thead>
                        <tbody>
                            {enrollments.map((item, idx) => (
                                <tr key={item._id} className="bg-white border-b hover:bg-gray-50">
                                    <th className="px-6 py-4">{idx + 1}</th>
                                    <td className="px-6 py-4">{item.userId?.name}</td>
                                    <td className="px-6 py-4">{item.courseId?.title}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>




            </div>

        </>
    )
}
