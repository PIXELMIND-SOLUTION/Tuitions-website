// src/components/Faqs.jsx
import React, { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const faqsData = [
  {
    question: "How does the tuition program work?",
    answer:
      "You receive 1-on-1 personalized coaching sessions from expert tutors based on your learning pace and academic goals."
  },
  {
    question: "Do you provide demo classes?",
    answer:
      "Yes! Every student is eligible for a free live demo session before enrolling in the program.",
  },
  {
    question: "Are classes recorded for later access?",
    answer:
      "Yes, all live sessions are recorded and saved. Students can access and revise them anytime.",
  },
  {
    question: "Can I switch my tutor anytime?",
    answer:
      "Absolutely! You can request a tutor change at any time if you feel the need for a different teaching style.",
  },
  {
    question: "Is there any certification provided?",
    answer:
      "Yes, after completing the course, students receive a verified completion certificate.",
  },
  {
    question: "What subjects do you cover?",
    answer:
      "We cover Mathematics, Science, Coding, Business, Languages, Creative Arts, and much more.",
  },
];

const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  // SECTION VIEWPORT OBSERVER
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  // CARD VIEWPORT ANIMATIONS
  useEffect(() => {
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("faq-animate");
          }
        });
      },
      { threshold: 0.25 }
    );

    cardsRef.current.forEach((card) => cardObserver.observe(card));

    return () => cardObserver.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative py-20 px-6 bg-gradient-to-b from-white to-blue-50 overflow-hidden transition-all duration-[1200ms] ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Decorative Elements */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png"
        className="absolute top-10 left-10 w-28 opacity-10 rotate-[-10deg]"
        alt=""
      />
      <img
        src="https://cdn-icons-png.flaticon.com/512/2907/2907253.png"
        className="absolute bottom-10 right-10 w-24 opacity-10 rotate-[20deg]"
        alt=""
      />
      <img
        src="https://cdn-icons-png.flaticon.com/512/2990/2990681.png"
        className="absolute top-1/2 left-[-40px] w-32 opacity-10 rotate-[15deg]"
        alt=""
      />

      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-300/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-300/20 blur-3xl rounded-full"></div>

      {/* Title */}
      <div className="max-w-3xl mx-auto text-center mb-12 relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Questions
          </span>
        </h2>
        <p className="text-gray-600 mt-4 text-lg">
          Find quick answers to the most common questions from students & parents.
        </p>
      </div>

      {/* FAQ CARDS */}
      <div className="max-w-4xl mx-auto space-y-5 relative z-10">
        {faqsData.map((faq, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="opacity-0 translate-y-5 faq-card bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/40 p-6 transition-all"
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <button
              onClick={() => toggle(i)}
              className="flex justify-between items-center w-full text-left"
            >
              <h3 className="text-xl font-semibold text-gray-900">{faq.question}</h3>

              <ChevronDown
                className={`w-6 h-6 text-gray-600 transition-transform ${
                  openIndex === i ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-500 ${
                openIndex === i ? "max-h-40 mt-4 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Card Animation Styles */}
      <style>{`
        .faq-animate {
          opacity: 1 !important;
          transform: translateY(0px) !important;
        }
        .faq-card {
          transition: all 0.8s ease;
        }
      `}</style>
    </section>
  );
};

export default Faqs;
