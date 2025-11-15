import React from 'react'
import CourseHome from '../CourseHome/CourseHome'
import About from '../About/About'
import Contact from '../Contact/Contact'
import { BadgeCheck, CheckCircle2, GraduationCap, Play, TvMinimal, User } from "lucide-react";
import Hero from "../../../public/Hero.webp";
import { Link } from "react-router-dom";
import Student from "../../../public/Student.webp";

export default function Home() {
    return (
        <>
            <section className="relative container mx-auto w-full px-6 py-16 md:py-24">
                <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
                    <div className="flex-1 text-center lg:text-left space-y-6 z-10">
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
                            Limitless learning at your{" "}
                            <span className="relative inline-block">
                                <span className="relative z-10">fingertips</span>
                                <span className="absolute bottom-1 left-0 w-full h-3 bg-yellow-400"></span>
                            </span>
                        </h1>

                        <p className="text-gray-600 text-base sm:text-lg">
                            Online learning and teaching marketplace with 5K+ courses & 10M students.
                            Taught by experts to help you acquire new skills.
                        </p>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-gray-600 text-sm sm:text-base">
                            <span>⭐ Learn with experts</span>
                            <span>🎓 Get certificate</span>
                            <span>💼 Get membership</span>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-6">
                            <button className="bg-red-100 text-red-600 font-medium px-6 py-3 rounded-lg hover:bg-red-800 hover:text-white transition-all duration-300">
                                Get Started
                            </button>
                            <button className="flex items-center justify-center sm:justify-start gap-2 text-blue-600 font-medium">
                                <span className="bg-blue-100 p-2 rounded-full">
                                    <Play className="w-5 h-5" />
                                </span>
                                Watch video
                            </button>
                        </div>
                    </div>

                    <div className="relative flex-1 flex justify-center items-center">
                        <div className="absolute top-10 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] lg:w-[400px] lg:h-[400px] bg-[#123661] rounded-full -z-10"></div>

                        <img src={Hero} alt="Student" className="w-[220px] sm:w-[280px] md:w-[320px] lg:w-[360px] relative z-10"
                        />

                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" alt="Angular" className="absolute top-4 right-4 w-8 sm:w-10" />
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" className="absolute bottom-8 right-10 w-7 sm:w-8" />
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="absolute top-1/3 -left-6 sm:w-10 w-8" />

                        <div className="absolute bottom-4 left-0 bg-white/25 backdrop-blur-md shadow-md px-4 py-3 rounded-lg flex items-center z-10 gap-2">
                            <span className="bg-yellow-400 p-2 rounded-full text-white">✉️</span>
                            <div>
                                <p className="text-gray-200 font-semibold text-sm">Congratulations</p>
                                <p className="text-gray-200 text-xs">Your admission completed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-gray-100 mt-20 py-10 mx-auto">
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
            <CourseHome />
            {/* Because API  */}
            <section id="Testimonial" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Trusted by Professionals</h2>
                        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                            Hear from dental professionals who rely on Zirkona for exceptional laboratory services
                        </p>
                    </div>

                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">

                        <div
                            className="break-inside-avoid bg-brand-cream rounded-2xl p-6 border border-brand-gold/20 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center gap-4 mb-4">
                                <img src="../../public/profile-picture-5.webp" loading="lazy"
                                    className="w-14 h-14 rounded-full border-2 border-brand-gold object-cover"
                                    alt="Dr. Sarah Johnson" />
                                <div>
                                    <h4 className="text-gray-900 font-bold">Dr. Sarah Johnson</h4>
                                    <p className="text-sm text-gray-600">Prosthodontist</p>
                                </div>
                            </div>
                            <div className="flex gap-1 mb-4">
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            </div>
                            <p className="text-gray-700 leading-relaxed">Outstanding quality and precision! Zirkona's digital
                                workflows have transformed how I deliver care to my patients. The fit and aesthetics are
                                consistently excellent.</p>
                        </div>

                        <div
                            className="break-inside-avoid bg-brand-cream rounded-2xl p-6 border border-brand-gold/20 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center gap-4 mb-4">
                                <img src="../../public/profile-picture-5.webp" loading="lazy"
                                    className="w-14 h-14 rounded-full border-2 border-brand-gold object-cover"
                                    alt="Dr. Michael Chen" />
                                <div>
                                    <h4 className="text-gray-900 font-bold">Dr. Michael Chen</h4>
                                    <p className="text-sm text-gray-600">Cosmetic Dentist</p>
                                </div>
                            </div>
                            <div className="flex gap-1 mb-4">
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-gray-300" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            </div>
                            <p className="text-gray-700 leading-relaxed">The veneers and crowns from Zirkona are simply stunning. My
                                patients are thrilled with the natural appearance and the turnaround time is impressive.</p>
                        </div>

                        <div
                            className="break-inside-avoid bg-brand-cream rounded-2xl p-6 border border-brand-gold/20 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center gap-4 mb-4">
                                <img src="../../public/profile-picture-5.webp" loading="lazy"
                                    className="w-14 h-14 rounded-full border-2 border-brand-gold object-cover"
                                    alt="Dr. Emily Rodriguez" />
                                <div>
                                    <h4 className="text-gray-900 font-bold">Dr. Emily Rodriguez</h4>
                                    <p className="text-sm text-gray-600">General Dentist</p>
                                </div>
                            </div>
                            <div className="flex gap-1 mb-4">
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            </div>
                            <p className="text-gray-700 leading-relaxed">Professional service and excellent communication. Zirkona's
                                team understands the clinical needs and always delivers on time. Highly recommended!</p>
                        </div>

                        <div
                            className="break-inside-avoid bg-brand-cream rounded-2xl p-6 border border-brand-gold/20 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center gap-4 mb-4">
                                <img src="../../public/profile-picture-5.webp" loading="lazy"
                                    className="w-14 h-14 rounded-full border-2 border-brand-gold object-cover"
                                    alt="Dr. David Thompson" />
                                <div>
                                    <h4 className="text-gray-900 font-bold">Dr. David Thompson</h4>
                                    <p className="text-sm text-gray-600">Oral Surgeon</p>
                                </div>
                            </div>
                            <div className="flex gap-1 mb-4">
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-gray-300" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            </div>
                            <p className="text-gray-700 leading-relaxed">The surgical guides are incredibly accurate. Zirkona's
                                attention to detail has significantly improved my implant success rate.</p>
                        </div>

                        <div
                            className="break-inside-avoid bg-brand-cream rounded-2xl p-6 border border-brand-gold/20 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center gap-4 mb-4">
                                <img src="../../public/profile-picture-5.webp" loading="lazy"
                                    className="w-14 h-14 rounded-full border-2 border-brand-gold object-cover"
                                    alt="Dr. Lisa Parker" />
                                <div>
                                    <h4 className="text-gray-900 font-bold">Dr. Lisa Parker</h4>
                                    <p className="text-sm text-gray-600">Restorative Specialist</p>
                                </div>
                            </div>
                            <div className="flex gap-1 mb-4">
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            </div>
                            <p className="text-gray-700 leading-relaxed">Exceptional craftsmanship and reliable service. Zirkona has
                                become an integral part of my practice's success. The quality speaks for itself.</p>
                        </div>

                        <div
                            className="break-inside-avoid bg-brand-cream rounded-2xl p-6 border border-brand-gold/20 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center gap-4 mb-4">
                                <img src="../../public/profile-picture-5.webp" loading="lazy"
                                    className="w-14 h-14 rounded-full border-2 border-brand-gold object-cover"
                                    alt="Dr. James Wilson" />
                                <div>
                                    <h4 className="text-gray-900 font-bold">Dr. James Wilson</h4>
                                    <p className="text-sm text-gray-600">Implant Specialist</p>
                                </div>
                            </div>
                            <div className="flex gap-1 mb-4">
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <svg className="w-5 h-5 fill-brand-gold" viewBox="0 0 20 20">
                                    <path
                                        d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            </div>
                            <p className="text-gray-700 leading-relaxed">Partnership with Zirkona has elevated my practice. Their
                                CAD/CAM technology ensures precision that my patients can feel and see.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-white dark:bg-gray-900">
                <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
                    <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
                        <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">Designed for business teams like yours</h2>
                        <p className="mb-5 font-light text-gray-500 sm:text-xl dark:text-gray-400">Here at Flowbite we focus on markets where technology, innovation, and capital can unlock long-term value and drive economic growth.</p>
                    </div>
                    <div className="space-y-8 lg:grid lg:grid-cols-3 sm:gap-6 xl:gap-10 lg:space-y-0">
                        {/* Pricing Card */}
                        <div className="flex flex-col p-6 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-lg border border-gray-100 shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
                            <h3 className="mb-4 text-2xl font-semibold">Starter</h3>
                            <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">Best option for personal use &amp; for your next project.</p>
                            <div className="flex justify-center items-baseline my-8">
                                <span className="mr-2 text-5xl font-extrabold">$29</span>
                                <span className="text-gray-500 dark:text-gray-400">/month</span>
                            </div>
                            {/* List */}
                            <ul role="list" className="mb-8 space-y-4 text-left">
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Individual configuration</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>No setup, or hidden fees</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Team size: <span className="font-semibold">1 developer</span></span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Premium support: <span className="font-semibold">6 months</span></span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Free updates: <span className="font-semibold">6 months</span></span>
                                </li>
                            </ul>
                            <a href="#" className="text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:ring-primary-200 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-white  dark:focus:ring-primary-900">Get started</a>
                        </div>
                        {/* Pricing Card */}
                        <div className="flex flex-col p-6 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-lg border border-gray-100 shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
                            <h3 className="mb-4 text-2xl font-semibold">Company</h3>
                            <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">Relevant for multiple users, extended &amp; premium support.</p>
                            <div className="flex justify-center items-baseline my-8">
                                <span className="mr-2 text-5xl font-extrabold">$99</span>
                                <span className="text-gray-500 dark:text-gray-400">/month</span>
                            </div>
                            {/* List */}
                            <ul role="list" className="mb-8 space-y-4 text-left">
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Individual configuration</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>No setup, or hidden fees</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Team size: <span className="font-semibold">10 developers</span></span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Premium support: <span className="font-semibold">24 months</span></span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Free updates: <span className="font-semibold">24 months</span></span>
                                </li>
                            </ul>
                            <a href="#" className="text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:ring-primary-200 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-white  dark:focus:ring-primary-900">Get started</a>
                        </div>
                        {/* Pricing Card */}
                        <div className="flex flex-col p-6 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-lg border border-gray-100 shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
                            <h3 className="mb-4 text-2xl font-semibold">Enterprise</h3>
                            <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">Best for large scale uses and extended redistribution rights.</p>
                            <div className="flex justify-center items-baseline my-8">
                                <span className="mr-2 text-5xl font-extrabold">$499</span>
                                <span className="text-gray-500 dark:text-gray-400">/month</span>
                            </div>
                            {/* List */}
                            <ul role="list" className="mb-8 space-y-4 text-left">
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Individual configuration</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>No setup, or hidden fees</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Team size: <span className="font-semibold">100+ developers</span></span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Premium support: <span className="font-semibold">36 months</span></span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    {/* Icon */}
                                    <svg className="flex-shrink-0 w-5 h-5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    <span>Free updates: <span className="font-semibold">36 months</span></span>
                                </li>
                            </ul>
                            <a href="#" className="text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:ring-primary-200 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-white  dark:focus:ring-primary-900">Get started</a>
                        </div>
                    </div>
                </div>
            </section>
            <Contact />
        </>
    )
}
function Feature({ text }) {
    return (
        <div className="flex items-center justify-center md:justify-start gap-2">
            <CheckCircle2 className="text-green-600 w-5 h-5 shrink-0" />
            <span className="text-gray-800 font-medium text-sm sm:text-base">{text}</span>
        </div>
    );
}