// src/pages/HomePage.js
import React, { useState, useEffect } from "react";
import { Globe, Users, Award, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Navbar from "../smallComponents/Navbar";
import HeroBanner from "../smallComponents/HeroBanner";
import SearchSection from "../smallComponents/SearchSection";
import SubjectDetails from "./SubjectSection";
import subjectData from "./SubjectData";
import BookingSteps from "./BookingSteps";
import Faqs from "./Faqs";

const HomePage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const subjects = Object.keys(subjectData).map((name) => ({
    name,
    icon: subjectData[name].icon,
    students: subjectData[name].students,
  }));
  console.log(subjects);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

      <Navbar scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <HeroBanner />

      <SearchSection query={query} setQuery={setQuery} />


      

      <BookingSteps/>

      <Faqs/>

    </div>
  );
};

export default HomePage;
