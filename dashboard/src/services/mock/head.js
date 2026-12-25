// Sample data for the Division Head pages (the head of the Development division).
export const headDb = {
  activities: [
    { id: 1, title: "Code review night", type: "Session", date: "2027-01-12", time: "15:00", place: "Room 204" },
    { id: 2, title: "Build a landing page challenge", type: "Challenge", date: "2027-01-19", time: "14:00", place: "Main lab" },
    { id: 3, title: "Hack Sprint 24h", type: "Hackathon", date: "2026-12-27", time: "09:00", place: "Main lab" },
  ],
  training: [
    { id: 1, title: "React basics workshop", date: "2027-01-09", time: "10:00", place: "Room 101", trainer: "Samuel T.", topic: "Components and state" },
    { id: 2, title: "Git and GitHub workshop", date: "2027-01-23", time: "10:00", place: "Room 204", trainer: "Riya S.", topic: "Branches and pull requests" },
  ],
 learning: {
  // Development Division
  dev: {
    roadmap: [
      {
        id: 1,
        title: "Onboarding and Programming Foundations",
        description: "Get oriented in the Development Division and learn how software work is organized.",
        learningObjectives: [
          "Understand the Development Division and its activities.",
          "Review basic programming concepts and introductory web programming.",
          "Understand how software projects are organized.",
        ],
        order: 1,
      },
      {
        id: 2,
        title: "Development Tools and Version Control",
        description: "Learn the collaboration tools and practices used to work on shared software projects.",
        learningObjectives: [
          "Use Git and GitHub repositories.",
          "Work with commits, branches, and pull requests.",
          "Learn introductory software architecture and development practices.",
        ],
        resourceIds: [2],
        order: 2,
      },
      {
        id: 3,
        title: "Modern Development Technologies",
        description: "Explore relevant web, mobile, or system technologies and configurable frameworks.",
        learningObjectives: [
          "Explore modern development technologies and frameworks.",
          "Understand tools and technology stacks used by the division's projects.",
          "Choose technologies based on project needs.",
        ],
        resourceIds: [1],
        order: 3,
      },
      {
        id: 4,
        title: "Collaboration and Team Formation",
        description: "Practice collaborative development and contributing to existing projects.",
        learningObjectives: [
          "Understand team roles and collaborative software development.",
          "Practice communication and contributing to an existing repository.",
          "Review and contribute to other developers' work.",
        ],
        order: 4,
      },
      {
        id: 5,
        title: "Practical Project Development",
        description: "Apply development skills to a real-world problem through a team project.",
        learningObjectives: [
          "Identify a real-world problem and develop a project idea.",
          "Plan project requirements and milestones.",
          "Implement a functional software product collaboratively.",
        ],
        order: 5,
      },
      {
        id: 6,
        title: "Project Integration and Code Review",
        description: "Integrate contributions, review a codebase, and demonstrate completed work.",
        learningObjectives: [
          "Clone and understand an existing codebase.",
          "Merge contributions and review code.",
          "Identify implementation issues, improve the project, and demonstrate the result.",
        ],
        order: 6,
      },
    ],

    materials: [
      {
        id: 1,
        title: "MDN Web Development",
        type: "Course",
        link: "https://developer.mozilla.org/en-US/docs/Learn",
      },
      {
        id: 2,
        title: "Pro Git Book",
        type: "Book",
        link: "https://git-scm.com/book",
      },
    ],
  },

  // Competitive Programming Division
  cp: {
    roadmap: [
      {
        id: 1,
        title: "Competitive Programming Introduction",
        description: "Learn contest formats, online judges, and how to submit a solution.",
        learningObjectives: [
          "Understand competitive programming and contest formats.",
          "Explore problem-solving platforms and solution submissions.",
          "Take part in an introductory or trial contest.",
        ],
        order: 1,
      },
      {
        id: 2,
        title: "Programming Foundations",
        description: "Build core programming fluency for solving introductory problems.",
        learningObjectives: [
          "Practice Python fundamentals, input, and output.",
          "Use conditions, loops, and functions.",
          "Solve basic programming problems.",
        ],
        order: 2,
      },
      {
        id: 3,
        title: "Basic Data Structures",
        description: "Use foundational data structures to solve programming problems.",
        learningObjectives: [
          "Understand arrays and stacks.",
          "Practice basic data manipulation.",
          "Solve problems that use fundamental data structures.",
        ],
        order: 3,
      },
      {
        id: 4,
        title: "Problem-Solving Techniques",
        description: "Recognize common patterns and apply them to different problems.",
        learningObjectives: [
          "Understand two-pointer techniques and prefix sums.",
          "Recognize recurring problem patterns.",
          "Practice selecting a suitable technique for a problem.",
        ],
        order: 4,
      },
      {
        id: 5,
        title: "Algorithms and Advanced Data Structures",
        description: "Study algorithmic ideas and improve the efficiency of solutions.",
        learningObjectives: [
          "Study relevant algorithms and data structures.",
          "Analyze problem constraints.",
          "Improve solution efficiency while maintaining correctness.",
        ],
        order: 5,
      },
      {
        id: 6,
        title: "Guided Problem-Solving Practice",
        description: "Apply learning through topic-based problem sets and guided practice.",
        learningObjectives: [
          "Solve topic-based problem sets.",
          "Explain solution approaches.",
          "Analyze time and space complexity and improve correctness.",
        ],
        order: 6,
      },
      {
        id: 7,
        title: "Contests and Mock Competitions",
        description: "Practice timed problem-solving and contest teamwork.",
        learningObjectives: [
          "Participate in internal contests and mock competitions.",
          "Practice contest strategy and time management.",
          "Work effectively with contest teammates.",
        ],
        order: 7,
      },
      {
        id: 8,
        title: "Contest Analysis and Improvement",
        description: "Review performance and use mistakes to guide future practice.",
        learningObjectives: [
          "Review contest performance and incorrect submissions.",
          "Compare alternative solutions.",
          "Identify weaker topics and create an improvement plan.",
        ],
        order: 8,
      },
      {
        id: 9,
        title: "Competition Preparation",
        description: "Prepare collaboratively for relevant programming competitions.",
        learningObjectives: [
          "Prepare for ICPC, EtCPC, and other relevant competitions.",
          "Practice teamwork and contest performance.",
          "Use practice results to guide continued preparation.",
        ],
        order: 9,
      },
    ],

    materials: [],
  },

  // Capacity Building Division
  cb: {
    roadmap: [
      {
        id: 1,
        title: "Computational Thinking",
        description: "Develop logical reasoning and learn to break down problems.",
        learningObjectives: [
          "Understand computational thinking.",
          "Develop logical reasoning and basic problem-solving habits.",
          "Practice breaking larger problems into smaller parts.",
        ],
        order: 1,
      },
      {
        id: 2,
        title: "Foundational Programming",
        description: "Build confidence with introductory technical concepts and practice.",
        learningObjectives: [
          "Understand introductory programming concepts.",
          "Develop foundational technical knowledge.",
          "Practice core programming skills.",
        ],
        order: 2,
      },
      {
        id: 3,
        title: "Communication Skills",
        description: "Practice communicating ideas clearly and sharing knowledge.",
        learningObjectives: [
          "Communicate ideas clearly.",
          "Participate in group discussions.",
          "Practice sharing knowledge with others.",
        ],
        order: 3,
      },
      {
        id: 4,
        title: "Teamwork and Peer Learning",
        description: "Build collaborative learning habits with other members.",
        learningObjectives: [
          "Collaborate with other members.",
          "Participate in peer-learning groups.",
          "Practice teamwork and shared learning.",
        ],
        order: 4,
      },
      {
        id: 5,
        title: "Presentation and Public Speaking",
        description: "Prepare and present topics in seminars and peer-learning activities.",
        learningObjectives: [
          "Prepare and deliver presentations.",
          "Present technical topics and participate in seminars.",
          "Share experiences and knowledge with others.",
        ],
        order: 5,
      },
      {
        id: 6,
        title: "Project Management",
        description: "Learn introductory planning and coordination practices.",
        learningObjectives: [
          "Understand planning and organization.",
          "Define goals and milestones.",
          "Coordinate activities and practice basic project management.",
        ],
        order: 6,
      },
      {
        id: 7,
        title: "Leadership Development",
        description: "Develop accountability and support small club activities.",
        learningObjectives: [
          "Develop leadership skills and accountability.",
          "Coordinate small activities.",
          "Support other members in their learning and participation.",
        ],
        order: 7,
      },
      {
        id: 8,
        title: "Career and Professional Readiness",
        description: "Explore professional expectations, mentorship, and career development.",
        learningObjectives: [
          "Understand professional expectations and communication.",
          "Participate in mentorship.",
          "Explore career development and professional opportunities.",
        ],
        order: 8,
      },
    ],

    materials: [],
  },
},
  responsibilities: { 11: "Code reviewer", 12: "Team lead" },
  attendance: {},
  assignments: { 1: [11, 17] },
  reports: [{ id: 1, period: "Term 1, 2026", date: "2026-11-30", status: "Submitted" }],
  teams: [
    {
      id: 1, applicationId: 1, division: "dev", name: "CodeNest", description: "A student-proposed software development group.", source: "group", status: "pending", createdAt: "2026-12-18",
      members: [
        { id: 101, name: "Abenezer Mulu", skills: ["React", "JavaScript"], level: "intermediate", interests: ["Web development"] },
        { id: 102, name: "Selam Worku", skills: ["Figma", "UI"], level: "beginner", interests: ["UI/UX"] },
        { id: 103, name: "Nahom Desta", skills: ["Node.js", "Databases"], level: "intermediate", interests: ["Backend development"] },
      ],
    },
  ],
};
