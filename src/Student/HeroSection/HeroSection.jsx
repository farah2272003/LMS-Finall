import React from "react";
import { BadgeCheck, GraduationCap, Play, TvMinimal, User } from "lucide-react";
import Hero from "../../../public/Hero.png";

export default function HeroSection() {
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

            <div className="container mx-auto px-6 pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#f7c12ed3] rounded-lg p-6 flex items-center justify-center gap-5 text-center">
                    <TvMinimal size={40} color="yellow" />
                    <div>
                        <h2 className="font-extrabold text-2xl mb-0">10K</h2>
                        <p>Online Courses</p>
                    </div>
                </div>

                <div className="bg-[#9a9ea4] rounded-lg p-6 flex items-center justify-center gap-5 text-center">
                    <User size={40} color="gray" />
                    <div>
                        <h2 className="font-extrabold text-2xl mb-0">200+</h2>
                        <p>Expert Tutors</p>
                    </div>
                </div>

                <div className="bg-[#a07fde] rounded-lg p-6 flex items-center justify-center gap-5 text-center">
                    <GraduationCap size={40} color="purple" />
                    <div>
                        <h2 className="font-extrabold text-2xl mb-0">15K+</h2>
                        <p>Students Enrolled</p>
                    </div>
                </div>

                <div className="bg-[#9ee4cf] rounded-lg p-6 flex items-center justify-center gap-5 text-center">
                    <BadgeCheck size={40} color="green" />
                    <div>
                        <h2 className="font-extrabold text-2xl mb-0">6K+</h2>
                        <p>Certified Courses</p>
                    </div>
                </div>
            </div>
        </>
    );
}
