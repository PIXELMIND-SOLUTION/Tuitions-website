// src/components/SearchSection.js
import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import subjectData from "../components/SubjectData";

const SearchSection = ({ query, setQuery }) => {
  const [animate, setAnimate] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setAnimate(true), 150);
  }, []);

  const subjectsArray = Object.entries(subjectData);
  const searchableItems = subjectsArray.filter(([name]) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="relative pt-20 pb-20 px-6bg-gradient-to-lr from-blue-50 to-blue-50 overflow-hidden">

      {/* ------------------------------------------------ */}
      {/* BACKGROUND FLOATING ICONS                        */}
      {/* ------------------------------------------------ */}

      {/* Floating Search icon */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/954/954591.png"
        className="absolute top-10 left-10 w-16 opacity-[0.15] floating-slow rotate-[-10deg]"
        alt="search-icon"
      />

      {/* Floating Pencil */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
        className="absolute bottom-20 right-16 w-20 opacity-[0.14] floating-fast rotate-[15deg]"
        alt="pencil"
      />
      {/* ------------------------------------------------ */}
      {/* SEARCH TITLE + BOX                               */}
      {/* ------------------------------------------------ */}

      <div
        className={`max-w-3xl mx-auto text-center transition-all duration-[1200ms] ease-out ${
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h1 className="text-5xl font-bold mb-6">
          Find Your Perfect Learning Path
        </h1>

        <div className="relative w-full">
          <div
            className={`flex items-center bg-white shadow-xl rounded-full px-6 py-4 transition-all duration-[1500ms] ${
              animate ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            <Search className="w-6 h-6" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search subjects..."
              className="w-full ml-3 outline-none text-lg"
            />
          </div>
        </div>

        {!query && (
          <button
            onClick={() => navigate("/allsubjects")}
            className="mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 
                       text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg 
                       hover:scale-105 transition-all"
          >
            View All Subjects
          </button>
        )}
      </div>

      {/* ------------------------------------------------ */}
      {/* SEARCH RESULT CARDS                              */}
      {/* ------------------------------------------------ */}

      {query && (
        <div className="mt-12 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {searchableItems.map(([name, details], i) => (
            <div
              key={name}
              onClick={() => navigate(`/subject/${name}`)}
              className="relative h-64 rounded-3xl cursor-pointer overflow-hidden shadow-xl 
                         border border-white/40 bg-white/70 backdrop-blur-xl
                         hover:shadow-3xl hover:-translate-y-3 transition-all duration-500"
            >
              <img
                src={details.image}
                alt={name}
                className="absolute inset-0 w-full h-full object-cover 
                           group-hover:scale-110 transition-all duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10"></div>

              <div className="absolute bottom-5 left-5 text-white">
                <h3 className="text-2xl font-bold">{name}</h3>
                <p className="text-sm text-gray-300">{details.students} enrolled</p>
              </div>
            </div>
          ))}

          {searchableItems.length === 0 && (
            <p className="text-gray-400 text-center col-span-full py-10 text-lg">
              No subjects found.
            </p>
          )}
        </div>
      )}

      {/* ------------------------------------------------ */}
      {/* FLOATING ANIMATION CSS                           */}
      {/* ------------------------------------------------ */}

      <style>{`
        @keyframes floatSlow {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes floatMedium {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        @keyframes floatFast {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-22px); }
        }
        
        .floating-slow { animation: floatSlow 6s ease-in-out infinite; }
        .floating-medium { animation: floatMedium 4s ease-in-out infinite; }
        .floating-fast { animation: floatFast 3s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default SearchSection;
