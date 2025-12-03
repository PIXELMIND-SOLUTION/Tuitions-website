// src/components/SubjectsSection.js
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../smallComponents/Navbar";
import subjectData from "./SubjectData";

const SubjectsSection = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const subjectsArray = Object.entries(subjectData); 
  

  // SEARCH FILTER
  const filteredSubjects = subjectsArray.filter(([name]) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll(".subject-card");

    if (!cards) return;

    const restart = (el, cls) => {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;

          if (entry.isIntersecting) restart(el, "animate");
          else el.classList.remove("animate");
        });
      },
      { threshold: 0.3 }
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [filteredSubjects]);

  return (
    <>
      <Navbar scrolled={true} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <div className="pt-24"></div>

      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 via-blue to-blue-50 relative overflow-hidden">

        {/* Decorative Blobs */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300/20 blur-3xl rounded-full -translate-x-20 -translate-y-10"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-300/20 blur-3xl rounded-full translate-x-20 translate-y-10"></div>

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 leading-tight">
          Explore All{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Tuition Subjects
          </span>
        </h2>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mt-10">
          <input
            type="text"
            placeholder="Search subjects..."
            className="w-full bg-white shadow-xl p-4 px-6 rounded-full text-lg outline-none border border-gray-200"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Cards Grid */}
        <div
          ref={containerRef}
          className="max-w-7xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10"
        >
          {filteredSubjects.map(([name, subject], i) => {
            const animType = i % 2 === 0 ? "from-left" : "from-right";

            return (
              <div
                key={name}
                onClick={() => navigate(`/subject/${name}`)}
                className={`subject-card ${animType} group
                  relative h-64 rounded-3xl cursor-pointer
                  overflow-hidden shadow-xl border border-white/40
                  hover:shadow-3xl hover:-translate-y-3 transition-all duration-500
                  opacity-0 translate-x-0
                `}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Background Image */}
                <img
                  src={subject.image}
                  alt={name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10"></div>

                {/* Title on Overlay */}
                <div className="absolute bottom-5 left-5 text-white">
                  <h3 className="text-2xl font-bold drop-shadow-lg">{name}</h3>
                  <p className="text-sm text-gray-200">{subject.students} Enrolled</p>
                </div>
              </div>
            );
          })}

          {filteredSubjects.length === 0 && (
            <p className="text-center text-gray-500 text-xl col-span-full py-10">
              No subjects found.
            </p>
          )}
        </div>

        {/* Animations */}
        <style>{`
          .from-left { transform: translateX(-70px); }
          .from-right { transform: translateX(70px); }

          .animate {
            opacity: 1 !important;
            transform: translateX(0) !important;
          }
        `}</style>
      </section>
    </>
  );
};

export default SubjectsSection;
