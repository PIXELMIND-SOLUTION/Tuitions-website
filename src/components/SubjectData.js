// src/data/subjectData.js

const subjectData = {
  Mathematics: {
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135692.png",
    desc: "Master algebra, geometry, calculus, and advanced problem-solving with structured guidance.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",

    topics: [
      "Algebra Basics",
      "Geometry Foundations",
      "Calculus I & II",
      "Advanced Problem Solving",
      "Statistics",
    ],

    learn: [
      "Solve complex equations",
      "Understand mathematical patterns",
      "Build strong logical reasoning",
      "Prepare for competitive exams",
    ],

    students: "2,500+",
    level: "Beginner to Advanced",
    duration: "4–12 Weeks",
    rating: 4.9,
    tutor: {
      name: "Dr. Elena Foster",
      experience: "12+ Years",
      photo: "https://randomuser.me/api/portraits/women/47.jpg",
    },
  },

  Science: {
    icon: "https://cdn-icons-png.flaticon.com/512/2942/2942931.png",
    desc: "Learn physics, chemistry, and biology through interactive experiments and practical examples.",
    image: "https://images.unsplash.com/photo-1581091870627-df9a6f3cfe19?w=900&q=80",

    topics: ["Physics", "Chemistry", "Biology", "Lab Experiments", "Space Science"],
    learn: [
      "Understand natural phenomena",
      "Perform real experiments",
      "Build scientific reasoning",
      "Explore modern scientific inventions",
    ],

    students: "1,800+",
    level: "All Levels",
    duration: "6–14 Weeks",
    rating: 4.8,
    tutor: {
      name: "Prof. Richard Alvarez",
      experience: "15+ Years",
      photo: "https://randomuser.me/api/portraits/men/32.jpg",
    },
  },

  Languages: {
    icon: "https://cdn-icons-png.flaticon.com/512/2972/2972278.png",
    desc: "Learn to speak confidently with immersive language training from native tutors.",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=900&q=80",

    topics: ["English", "Spanish", "French", "German", "Arabic"],

    learn: ["Speak fluently", "Improve pronunciation", "Master grammar", "Build vocabulary"],

    students: "1,200+",
    level: "Beginner to Expert",
    duration: "8–20 Weeks",
    rating: 4.7,
    tutor: {
      name: "Maria Gonzalez",
      experience: "10+ Years",
      photo: "https://randomuser.me/api/portraits/women/20.jpg",
    },
  },

  Business: {
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135671.png",
    desc: "Grow your skills in leadership, marketing, finance, and entrepreneurship.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=900&q=80",

    topics: ["Marketing", "Finance", "Entrepreneurship", "Leadership", "Strategy"],

    learn: [
      "Start your own business",
      "Master financial planning",
      "Develop leadership qualities",
      "Create business strategies",
    ],

    students: "900+",
    level: "All Levels",
    duration: "5–16 Weeks",
    rating: 4.8,
    tutor: {
      name: "James Walker",
      experience: "18+ Years",
      photo: "https://randomuser.me/api/portraits/men/55.jpg",
    },
  },
  ComputerScience: {
    icon: "https://cdn-icons-png.flaticon.com/512/906/906324.png",
    desc: "Learn programming, algorithms, AI concepts, and practical software building.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80",
    topics: ["Programming", "Data Structures", "AI Basics", "Web Development", "Algorithms"],
    learn: ["Write clean code", "Build real apps", "Learn AI fundamentals", "Understand computing logic"],
    students: "3,200+",
    level: "Beginner to Advanced",
    duration: "8–24 Weeks",
    rating: 4.9,
    tutor: {
      name: "Samantha Curtis",
      experience: "11+ Years",
      photo: "https://randomuser.me/api/portraits/women/12.jpg",
    },
  },

  History: {
    icon: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png",
    desc: "Explore world history, civilizations, and historic events that shaped humanity.",
    image: "https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=900&q=80",
    topics: ["Ancient History", "World Wars", "Civilizations", "Modern History"],
    learn: ["Understand global events", "Identify cultural roots", "Analyze historical causes"],
    students: "850+",
    level: "All Levels",
    duration: "4–10 Weeks",
    rating: 4.6,
    tutor: {
      name: "Christopher Myers",
      experience: "9+ Years",
      photo: "https://randomuser.me/api/portraits/men/38.jpg",
    },
  },

  ArtAndDesign: {
    icon: "https://cdn-icons-png.flaticon.com/512/542/542689.png",
    desc: "Enhance creativity with drawing, painting, digital art, and modern design concepts.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80",
    topics: ["Drawing", "Painting", "Color Theory", "Digital Art"],
    learn: ["Create artworks", "Learn visual balance", "Understand design principles"],
    students: "1,000+",
    level: "Beginner Friendly",
    duration: "6–12 Weeks",
    rating: 4.8,
    tutor: {
      name: "Emma Jenkins",
      experience: "8+ Years",
      photo: "https://randomuser.me/api/portraits/women/25.jpg",
    },
  },

  Music: {
    icon: "https://cdn-icons-png.flaticon.com/512/3342/3342137.png",
    desc: "Learn vocals, instruments, rhythm, and composition from expert musicians.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&q=80",
    topics: ["Vocals", "Guitar", "Piano", "Music Theory"],
    learn: ["Improve vocals", "Play instruments", "Understand rhythm"],
    students: "600+",
    level: "All Levels",
    duration: "4–18 Weeks",
    rating: 4.7,
    tutor: {
      name: "Alexander Brown",
      experience: "14+ Years",
      photo: "https://randomuser.me/api/portraits/men/60.jpg",
    },
  },

  Economics: {
    icon: "https://cdn-icons-png.flaticon.com/512/3069/3069172.png",
    desc: "Understand markets, money flow, global trade, and financial principles.",
    image: "https://images.unsplash.com/photo-1542228262-3d663b30676f?w=900&q=80",
    topics: ["Microeconomics", "Macroeconomics", "Markets", "Trade"],
    learn: ["Analyze markets", "Understand economic cycles", "Make data-based decisions"],
    students: "1,400+",
    level: "Intermediate",
    duration: "6–10 Weeks",
    rating: 4.8,
    tutor: {
      name: "Dr. Laura King",
      experience: "16+ Years",
      photo: "https://randomuser.me/api/portraits/women/42.jpg",
    },
  },

  Psychology: {
    icon: "https://cdn-icons-png.flaticon.com/512/4144/4144783.png",
    desc: "Understand human behavior, personality, mental processes, and emotional growth.",
    image: "https://images.unsplash.com/photo-1538041922607-8b596363c033?w=900&q=80",
    topics: ["Behavior Studies", "Cognitive Psychology", "Personality", "Mental Health"],
    learn: ["Understand emotions", "Study behavior models", "Improve thinking patterns"],
    students: "950+",
    level: "All Levels",
    duration: "5–15 Weeks",
    rating: 4.8,
    tutor: {
      name: "Dr. Hannah Lee",
      experience: "13+ Years",
      photo: "https://randomuser.me/api/portraits/women/35.jpg",
    },
  },

  CodingKids: {
    icon: "https://cdn-icons-png.flaticon.com/512/326/326298.png",
    desc: "Fun coding classes for kids including logic building, animations, and basic programming.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80",
    topics: ["Scratch", "Logic Games", "Animations", "Beginner Coding"],
    learn: ["Learn fun programming", "Build logic", "Create simple animations"],
    students: "1,700+",
    level: "Kids (6–14 yrs)",
    duration: "4–10 Weeks",
    rating: 4.9,
    tutor: {
      name: "Sarah Collins",
      experience: "7+ Years",
      photo: "https://randomuser.me/api/portraits/women/18.jpg",
    },
  },
};

export default subjectData;
