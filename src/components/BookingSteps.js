import React, { useEffect, useRef } from "react";
import { CalendarCheck, UserSearch, MessageSquare, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: <UserSearch className="w-10 h-10 text-blue-600" />,
    title: "1. Search Your Subject",
    desc: "Browse through our wide list of subjects, languages, and instruments to find what you want to learn.",
  },
  {
    icon: <CalendarCheck className="w-10 h-10 text-indigo-600" />,
    title: "2. Choose Your Tutor",
    desc: "View tutor profiles, ratings, experience, and availability before selecting the perfect mentor.",
  },
  {
    icon: <MessageSquare className="w-10 h-10 text-purple-600" />,
    title: "3. Schedule a Session",
    desc: "Pick a time that fits your routine. Instant confirmation ensures smooth and quick booking.",
  },
  {
    icon: <CheckCircle className="w-10 h-10 text-green-600" />,
    title: "4. Start Learning",
    desc: "Join your session via live video and begin your personalized learning journey.",
  },
];

const BookingSteps = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const items = sectionRef.current.querySelectorAll(".step-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;

          if (entry.isIntersecting) {
            el.classList.add("animate-step");
          } else {
            el.classList.remove("animate-step");
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          How to Book Your Tuition
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Follow these simple steps to get started with high-quality personalized tutoring.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {steps.map((step, idx) => (
          <div
            key={idx}
            style={{ transitionDelay: `${idx * 150}ms` }}
            className="step-card bg-white p-8 rounded-3xl shadow-xl transform opacity-0 translate-y-10 transition-all duration-700"
          >
            <div className="flex justify-center mb-6">
              <div className="p-5 bg-blue-100 rounded-2xl">{step.icon}</div>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
            <p className="text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* CSS Animation */}
      <style>{`
        .animate-step {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default BookingSteps;
