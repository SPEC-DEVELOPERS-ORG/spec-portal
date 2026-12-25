

// All Welcome page text and photos live here. Edit this file, not the components.
//
// To use a real photo: put the file in  public/images/  and set  image: '/images/your-photo.jpg'
// Leave  image: null  to show the colored placeholder.

// TODO: replace with the real founding story
export const about = {
  title: 'Built by students, for students',
  paragraphs: [
    'SPEC began with a simple idea: the best way to learn software engineering is to build software together. A handful of students started meeting to share what they knew, solve problems side by side and turn class projects into things people actually use.',
    'Today the club is entirely student-led. Members teach each other, review each other\'s code and form teams that take on hackathons, contests and real projects. Everything we do is about learning in the open and shipping what we build.',
  ],
  image: '/members.png',
}

// type must be 'Achievement' or 'Event'
export const achievements = [
  { id: 'e1', type: 'Event', title: 'SPEC opening', year: '2026', text: 'The memorable day of the opening of our club', image: '/opening.png', icon: '💻' },
  { id: 'e3', type: 'Event', title: 'Opening to development division', year: '2026', text: "One of the SPEC's division started today!", image: '/development.png', icon: '🌐' },
  { id: 'a1', type: 'Achievement', title: 'Cursor Hackathon', year: '2026', text: 'SPEC as a club hosted it and it inspired a lots of students to collab and build something that can make a difference.', image:'/cursor.png' , icon: '🏆' },
  
  { id: 'e2', type: 'Event', title: 'AWS Student Builder Group.', year: '2026', text: "Amazon Web Services Student Builder Group at Jimma University is Officially Launching It's Campus Kickoff.", image: '/AWS.png', icon: '🧩' },
  { id: 'a2', type: 'Achievement', title: 'Cyber Hackathon', year: '2026', text: 'It was held by SPEC and it was unforggetable experience for those who are interested in cyber path.', image: '/cyber.png', icon: '🛡️' },
  
  { id: 'a3', type: 'Achievement', title: 'Git & GitHub Tutorial', year: '2026', text: '', image: 'git&github.png', icon: '🚀' },
]

export const memories = [
  { id: 'm1', caption: 'Cursor Hackathon', image: '/cursorMemory.png', icon: '📸', tone: 0 },
  { id: 'm2', caption: 'Orientation Day', image: 'orientationCursor.png', icon: '👋', tone: 1 },
  { id: 'm3', caption: 'SPEC Mini Hackathon', image: 'specMini.png', icon: '🧠', tone: 2 },
  { id: 'm4', caption: 'AWS Community Kick Off', image: '/AWSMemory.png', icon: '🌿', tone: 3 },
  { id: 'm5', caption: 'The last Day of Cursor hackathon', image: 'CursorHackathon.png', icon: '🎤', tone: 1 },
  { id: 'm6', caption: 'Git and GitHub tutorial for development division', image: 'githubMemory.png', icon: '🎉', tone: 0 },
]


// Division cards. `activities` is optional: leave it out and no list is shown.
export const divisionCards = [
  {
    id: 'd1',
    slug: 'competitive',
    title: 'Competitive',
    text: 'This division aims to strengthen students’ problem-solving and algorithmic thinking abilities. It provides consistent training and exposure to competitive programming contests. ', 
activities: [
' Weekly problem-solving sessions and coding challenges. ',
' Team formation and coaching for ICPC, EtCPC, and other national/international contests. ',
' Algorithm and data structure bootcamps. ',
' Collaborative practice using platforms such as Codeforces, LeetCode, and HackerRank.',],
    icon: '🏆',
  },
  {
    id: 'd2',
    slug: 'development',
    title: 'Development',
    text: 'This division focuses on applying programming knowledge to solve real-world problems. Members work together on projects such as web applications, mobile apps and system development.',
    activities: [
      ' Basic training on modern tech stacks, tools and practices',
      ' Project-based workshops and hackathons',
      ' Building software solutions for campus or community use',
      ' Open-source collaboration and version control (Git/GitHub)',
      ' Semester-based project challenges that encourage innovation',
    ],
    icon: '💻',
  },
  {
    id: 'd3',
    slug: 'capacity-building',
    title: 'Capacity Building',
    text: "This division is responsible for the overall growth and sustainability of the club. It focuses on expanding membership, strengthening the club's public image, and ensuring continuous skill and leadership development among members. The division also plays a key role in planning and coordinating major club activities such as seminars, workshops, and hackathons, while maintaining strong relationships with industry professionals and other university communities. ",
activities: [
'Organizing seminars, public talks, and experience-sharing sessions with tech professionals and partner clubs.',
'Coordinating club-wide events such as hackathons, bootcamps, and training programs. ',
'Managing public relations, outreach, and promotional activities to increase visibility and engagement.',
'Running mentorship and leadership programs that help members develop both technical and soft skills.', ],
    icon: '🧠',
  },
]
