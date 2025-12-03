import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, CheckCircle } from "lucide-react";
import subjectData from "../components/SubjectData";
import Navbar from "../smallComponents/Navbar";

const SingleSubject = () => {
    const { name } = useParams();
    const navigate = useNavigate();

    const data = subjectData[name];

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center text-2xl text-gray-500">
                Subject Not Found
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
            
            {/* FIXED NAVBAR */}
            <Navbar scrolled={true} />

            {/* PAGE CONTENT WITH TOP PADDING */}
            <div className="pt-28">

                {/* Back Button */}
                <div className="p-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition"
                    >
                        <ArrowLeft />
                        <span>Back</span>
                    </button>
                </div>

                {/* Banner */}
                <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-xl max-w-5xl mx-auto">
                    <img
                        src={data.image}
                        alt={name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center space-y-4 text-center px-4">

                        {/* ICON AS IMAGE */}
                        <img
                            src={data.icon}
                            alt={name}
                            className="w-20 h-20 object-contain drop-shadow-lg rounded-xl"
                        />

                        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
                            {name}
                        </h1>
                    </div>
                </div>

                {/* CONTENT BLOCK */}
                <div className="max-w-5xl mx-auto p-6 space-y-10">

                    {/* Description */}
                    <p className="text-gray-700 text-lg leading-relaxed bg-white p-6 rounded-xl shadow">
                        {data.desc}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div className="bg-white p-6 rounded-xl shadow">
                            <p className="text-2xl font-bold">{data.students}</p>
                            <p className="text-gray-500">Students</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow">
                            <p className="text-2xl font-bold">{data.level}</p>
                            <p className="text-gray-500">Level</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow">
                            <p className="text-2xl font-bold">{data.duration}</p>
                            <p className="text-gray-500">Duration</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow flex items-center justify-center gap-2">
                            <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                            <p className="text-xl font-bold">{data.rating}</p>
                        </div>
                    </div>

                    {/* What You Will Learn */}
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="text-2xl font-bold mb-4">What You Will Learn</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {data.learn.map((item, i) => (
                                <div key={i} className="flex items-center space-x-3">
                                    <CheckCircle className="text-blue-600" />
                                    <p className="text-gray-700">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Topics */}
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="text-2xl font-bold mb-4">Topics Included</h2>
                        <div className="flex flex-wrap gap-3">
                            {data.topics.map((topic, i) => (
                                <span
                                    key={i}
                                    className="px-4 py-2 text-sm bg-blue-100 text-blue-700 rounded-full"
                                >
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Tutor Section */}
                    <div className="bg-white p-6 rounded-xl shadow flex items-center gap-6">
                        <img
                            src={data.tutor.photo}
                            alt="Tutor"
                            className="w-20 h-20 rounded-full shadow-lg"
                        />
                        <div>
                            <h3 className="text-xl font-bold">{data.tutor.name}</h3>
                            <p className="text-gray-600">{data.tutor.experience} Experience</p>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="text-center">
                        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:scale-105 transition">
                            Start Learning {name}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SingleSubject;
