import SPECaboutImg from "../assets/image.png";

// All Welcome page text and photos live here. Edit this file, not the components.
//
// To use a real photo: put the file in  public/images/  and set  image: '/images/your-photo.jpg'
// Leave  image: null  to show the colored placeholder.

// TODO: replace with the real founding story
export const about = {
  title: "Built by students, for students",

  paragraphs: [
    "SPEC began with a simple idea: the best way to learn software engineering is to build software together.",
    "Today the club is entirely student-led. Members teach each other, review each other's code and form teams that take on hackathons, contests and real projects.",
  ],

  image: SPECaboutImg,

  values: [
    {
      title: "Collaboration",
      text: "We learn and build together.",
      icon: "🤝",
    },
    {
      title: "Innovation",
      text: "We turn creative ideas into real projects.",
      icon: "💡",
    },
    {
      title: "Continuous Learning",
      text: "We improve our skills through practice.",
      icon: "📚",
    },
  ],
};

// type must be 'Achievement' or 'Event'
export const achievements = [
  {
    id: "a1",
    type: "Achievement",
    title: "Hackathon podium finish",
    year: "2026",
    image: null,
    icon: "🏆",
  },
  {
    id: "e1",
    type: "Event",
    title: "Annual club hackathon",
    year: "2026",
    image: null,
    icon: "💻",
  },
  {
    id: "e2",
    type: "Event",
    title: "Weekly practice sessions",
    year: "2026",
    image: null,
    icon: "🧩",
  },
  {
    id: "a2",
    type: "Achievement",
    title: "Programming contest finalists",
    year: "2025",
    image: null,
    icon: "🥇",
  },
  {
    id: "e3",
    type: "Event",
    title: "Intro to web development workshop",
    year: "2025",
    image: null,
    icon: "🌐",
  },
  {
    id: "a3",
    type: "Achievement",
    title: "Campus project shipped",
    year: "2025",
    image: null,
    icon: "🚀",
  },
];

export const memories = [
  { id: "m1", caption: "Cursor Hackathon", image: null, icon: "📸", tone: 0 },
  { id: "m2", caption: "Orientation Day", image: null, icon: "👋", tone: 1 },
  { id: "m3", caption: "Algorithms Night", image: null, icon: "🧠", tone: 2 },
  {
    id: "m4",
    caption: "Git and GitHub Workshop",
    image: null,
    icon: "🌿",
    tone: 3,
  },
  {
    id: "m5",
    caption: "Team Project Demo Day",
    image: null,
    icon: "🎤",
    tone: 1,
  },
  {
    id: "m6",
    caption: "End of Year Celebration",
    image: null,
    icon: "🎉",
    tone: 0,
  },
];
