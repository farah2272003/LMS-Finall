import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Student from "../../../public/Student.webp";

export default function About() {
    return (
        <>
            <section className="bg-gray-100 mt-20 py-10">
                <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-center gap-12 px-6">
                    
                    <div className="max-w-xl space-y-6 text-center md:text-left">
                        <span className="inline-block px-5 py-2 bg-gray-300 rounded-2xl text-sm md:text-base">
                            About us
                        </span>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
                            Why LearnUp Learning Platform?
                        </h2>

                        <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                            We’re developing an innovative platform designed for developers,
                            engineers, full-stack developers, and digital agencies. Get access to
                            modern, well-structured courses built by professionals.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 mb-8">
                            <Feature text="Wide Range of Courses" />
                            <Feature text="Cost-Effective" />
                            <Feature text="Global Networking" />
                            <Feature text="Get Certificate" />
                        </div>

                        <Link
                            to={"/"}
                            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300"
                        >
                            Create an Account
                        </Link>
                    </div>

                    <div className="flex items-center justify-center relative w-full md:w-1/2">
                        <div>
                            <img
                                src={Student}
                                alt="Student"
                                className="rounded-4xl object-cover w-full max-w-sm sm:max-w-md md:max-w-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

function Feature({ text }) {
    return (
        <div className="flex items-center justify-center md:justify-start gap-2">
            <CheckCircle2 className="text-green-600 w-5 h-5 shrink-0" />
            <span className="text-gray-800 font-medium text-sm sm:text-base">{text}</span>
        </div>
    );
}
