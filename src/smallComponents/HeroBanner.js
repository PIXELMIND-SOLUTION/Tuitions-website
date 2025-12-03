// src/components/HeroBanner.js
import React, { useEffect, useRef } from "react";
import { ChevronRight } from "lucide-react";

const HeroBanner = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const right = rightRef.current;

    const restart = (el, cls) => {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          restart(left, "hero-left");
          restart(right, "hero-right");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative pt-32 pb-20 px-6 bg-gradient-to-lr from-blue-50 to-blue-50 overflow-hidden"
    >
      {/* ---------------------------------------------- */}
      {/* NEW LEFT-SIDE FLOATING DECORATIVE ELEMENTS     */}
      {/* ---------------------------------------------- */}

      {/* Floating Ruler */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/1984/1984571.png"
        alt="ruler"
        className="absolute top-28 right-10 w-20 opacity-[0.15] rotate-[10deg] left-float-slow"
      />

      {/* Floating Light Bulb */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/671/671497.png"
        alt="bulb"
        className="absolute top-30 left-20 w-16 opacity-[0.18] rotate-[-8deg] left-float-medium"
      />

      {/* Floating Pencil */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
        alt="pencil"
        className="absolute top-[380px] left-0 w-20 opacity-[0.14] rotate-[15deg] left-float-fast"
      />

      {/* Soft blurred blob */}
      <div className="absolute top-40 left-0 w-72 h-72 bg-blue-300/20 blur-3xl rounded-full"></div>

      

      {/* ---------------------------------------------- */}
      {/* HERO CONTENT                                   */}
      {/* ---------------------------------------------- */}

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT TEXT */}
        <div ref={leftRef} className="opacity-0 translate-x-[-40px] order-2 md:order-1">
          <h1 className="text-6xl font-bold leading-tight">
            Learn Anything{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Anywhere
            </span>
          </h1>

          <p className="text-lg text-gray-600 mt-6">
            Personalized learning guided by world-class instructors.
          </p>

          <button className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full flex items-center space-x-2 hover:scale-110 transition-transform duration-300 shadow-lg">
            <span>Start Learning</span>
            <ChevronRight />
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div ref={rightRef} className="opacity-0 translate-x-[40px] order-1 md:order-2">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80"
            className="rounded-3xl shadow-2xl w-full"
          />
        </div>
      </div>

      {/* ---------------------------------------------- */}
      {/* Floating Animations CSS                        */}
      {/* ---------------------------------------------- */}
      <style>{`
        .hero-left { animation: leftSlide 0.9s ease forwards; }
        .hero-right { animation: rightSlide 0.9s ease forwards; }

        @keyframes leftSlide {
          0% { opacity:0; transform: translateX(-40px); }
          100% { opacity:1; transform: translateX(0px); }
        }
        @keyframes rightSlide {
          0% { opacity:0; transform: translateX(40px); }
          100% { opacity:1; transform: translateX(0px); }
        }

        /* LEFT-SIDE FLOAT ANIMATIONS */
        @keyframes leftFloatSlow {
          0%,100% { transform: translateY(0px) rotate(10deg); }
          50% { transform: translateY(-10px) rotate(14deg); }
        }
        @keyframes leftFloatMedium {
          0%,100% { transform: translateY(0px) rotate(-8deg); }
          50% { transform: translateY(-14px) rotate(-4deg); }
        }
        @keyframes leftFloatFast {
          0%,100% { transform: translateY(0px) rotate(15deg); }
          50% { transform: translateY(-18px) rotate(20deg); }
        }

        .left-float-slow { animation: leftFloatSlow 6s ease-in-out infinite; }
        .left-float-medium { animation: leftFloatMedium 4s ease-in-out infinite; }
        .left-float-fast { animation: leftFloatFast 3s ease-in-out infinite; }

        /* RIGHT FLOATING ANIMATIONS (already present) */
        @keyframes floatFast {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        .floating-fast { animation: floatFast 3s ease-in-out infinite; }
      `}
      </style>
    </section>
  );
};

export default HeroBanner;
