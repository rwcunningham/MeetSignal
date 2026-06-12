export const roles = [
  "Junior Developer",
  "Senior Engineer",
  "Founder",
  "Recruiter",
  "Designer",
  "Product Manager",
  "Student",
];

export const goals = [
  { id: "find_job", label: "Find a job" },
  { id: "hire_talent", label: "Hire talent" },
  { id: "find_collaborators", label: "Find collaborators" },
  { id: "learn_technical_skills", label: "Learn technical skills" },
  { id: "meet_founders", label: "Meet founders" },
  { id: "find_users_customers", label: "Find users/customers" },
  { id: "explore_tools_vendors", label: "Explore tools/vendors" },
  { id: "mentor_others", label: "Mentor others" },
];

export const topics = [
  { id: "ai_agents", label: "AI agents" },
  { id: "react", label: "React" },
  { id: "devops", label: "DevOps" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "design_systems", label: "Design systems" },
  { id: "startups", label: "Startups" },
  { id: "audio_tech", label: "Audio tech" },
  { id: "data_visualization", label: "Data visualization" },
  { id: "databases", label: "Databases" },
  { id: "cloud_infrastructure", label: "Cloud infrastructure" },
];

export const conversationStyles = [
  { id: "deep_technical", label: "Deep technical" },
  { id: "career_advice", label: "Career advice" },
  { id: "startup_business", label: "Startup/business" },
  { id: "casual_social", label: "Casual/social" },
  { id: "mentorship", label: "Mentorship" },
  { id: "brainstorming", label: "Brainstorming" },
];

export const availabilityOptions = [
  { id: "morning", label: "Morning" },
  { id: "lunch", label: "Lunch" },
  { id: "afternoon", label: "Afternoon" },
  { id: "evening", label: "Evening" },
];

export const conferenceTimeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
];

const slotWindows = {
  morning: ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
  lunch: ["12:00 PM", "12:30 PM", "1:00 PM"],
  afternoon: ["1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM"],
  evening: ["4:30 PM", "5:00 PM"],
};

const profileExtras = {
  "maya-chen": ["Stanford MS Computer Science", "Founder and CEO", "maya@tandemforge.dev"],
  "jordan-lee": ["Georgia Tech BS Computer Engineering", "Staff Platform Engineer", "jordan@nimbuslayer.io"],
  "priya-shah": ["NYU BA Psychology", "Technical Recruiting Lead", "priya@northstar.talent"],
  "alex-rivera": ["MIT PhD Media Arts", "Audio ML Researcher", "alex@signalroom.ai"],
  "sam-taylor": ["University of Michigan MBA", "Senior Product Manager", "sam@craftgrid.design"],
  "nina-patel": ["UC Berkeley BS EECS", "DevOps Engineer", "nina@deploywise.cloud"],
  "omar-hassan": ["Carnegie Mellon MS Security", "Security Engineer", "omar@redlinesec.com"],
  "lena-brooks": ["Northwestern BA Economics", "Founder", "lena@pocketops.co"],
  "chris-morgan": ["General Assembly Software Engineering", "Frontend Developer", "chris@opensource.dev"],
  "elena-garcia": ["UCLA BS Statistics", "Data Visualization Engineer", "elena@chartworks.io"],
  "tyler-nguyen": ["State University CS Candidate", "Student Builder", "tyler@stateu.edu"],
  "fatima-alvarez": ["RISD BFA Interaction Design", "Product Designer", "fatima@studionorth.design"],
  "ben-rosen": ["Duke BS Computer Science", "Database Product Manager", "ben@atlasdb.dev"],
  "zoe-kim": ["Lambda School Frontend", "Freelance React Developer", "zoe@buildwithzoe.dev"],
  "marcus-wright": ["Howard University MBA", "Founder", "marcus@harborsec.co"],
  "rachel-stein": ["Boston University BA Communications", "Startup Recruiter", "rachel@launchpadpeople.com"],
};

const bookedById = {
  "maya-chen": ["11:30 AM", "3:00 PM"],
  "jordan-lee": ["10:30 AM", "2:30 PM"],
  "priya-shah": ["1:30 PM"],
  "alex-rivera": ["12:30 PM", "4:30 PM"],
  "sam-taylor": ["9:30 AM", "2:00 PM"],
  "nina-patel": ["11:00 AM"],
  "omar-hassan": ["3:30 PM"],
  "lena-brooks": ["12:00 PM"],
  "chris-morgan": ["10:00 AM"],
  "elena-garcia": ["4:00 PM"],
  "tyler-nguyen": ["9:00 AM"],
  "fatima-alvarez": ["1:00 PM"],
  "ben-rosen": ["2:30 PM"],
  "zoe-kim": ["5:00 PM"],
  "marcus-wright": ["11:30 AM"],
  "rachel-stein": ["12:30 PM"],
};

function availableSlotsFor(availability, bookedSlots = []) {
  const slots = availability.flatMap((window) => slotWindows[window] ?? []);
  return [...new Set(slots)].filter((slot) => !bookedSlots.includes(slot));
}

function avatarFor(name, id) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(id)}&initials=${initials}`;
}

const baseAttendees = [
  {
    id: "maya-chen",
    name: "Maya Chen",
    role: "Founder",
    company: "Tandem Forge",
    bio: "Building an AI devtools startup for agentic code review.",
    goals: ["find_collaborators", "find_users_customers", "hire_talent"],
    topics: ["ai_agents", "react", "startups", "data_visualization"],
    conversationStyle: ["startup_business", "brainstorming", "deep_technical"],
    availability: ["lunch", "afternoon", "evening"],
  },
  {
    id: "jordan-lee",
    name: "Jordan Lee",
    role: "Senior Engineer",
    company: "Nimbus Layer",
    bio: "Scaling cloud infrastructure for real-time developer products.",
    goals: ["mentor_others", "learn_technical_skills", "explore_tools_vendors"],
    topics: ["cloud_infrastructure", "devops", "databases", "react"],
    conversationStyle: ["deep_technical", "mentorship"],
    availability: ["morning", "lunch", "afternoon"],
  },
  {
    id: "priya-shah",
    name: "Priya Shah",
    role: "Recruiter",
    company: "Northstar Talent",
    bio: "Hiring frontend and platform engineers for high-growth teams.",
    goals: ["hire_talent", "meet_founders"],
    topics: ["react", "design_systems", "startups", "ai_agents"],
    conversationStyle: ["career_advice", "casual_social"],
    availability: ["morning", "afternoon", "evening"],
  },
  {
    id: "alex-rivera",
    name: "Alex Rivera",
    role: "Senior Engineer",
    company: "Signal Room Lab",
    bio: "Researching audio ML interfaces and low-latency collaboration.",
    goals: ["find_collaborators", "learn_technical_skills"],
    topics: ["audio_tech", "ai_agents", "data_visualization", "databases"],
    conversationStyle: ["deep_technical", "brainstorming"],
    availability: ["lunch", "evening"],
  },
  {
    id: "sam-taylor",
    name: "Sam Taylor",
    role: "Product Manager",
    company: "CraftGrid",
    bio: "Working on design systems that shorten enterprise product cycles.",
    goals: ["find_users_customers", "explore_tools_vendors", "find_collaborators"],
    topics: ["design_systems", "react", "data_visualization", "startups"],
    conversationStyle: ["startup_business", "brainstorming", "casual_social"],
    availability: ["morning", "lunch", "afternoon"],
  },
  {
    id: "nina-patel",
    name: "Nina Patel",
    role: "Senior Engineer",
    company: "DeployWise",
    bio: "DevOps engineer making release systems less fragile.",
    goals: ["mentor_others", "explore_tools_vendors"],
    topics: ["devops", "cloud_infrastructure", "cybersecurity", "databases"],
    conversationStyle: ["deep_technical", "mentorship"],
    availability: ["morning", "afternoon"],
  },
  {
    id: "omar-hassan",
    name: "Omar Hassan",
    role: "Senior Engineer",
    company: "Redline Security",
    bio: "Cybersecurity engineer focused on secure agent sandboxes.",
    goals: ["learn_technical_skills", "find_collaborators"],
    topics: ["cybersecurity", "ai_agents", "devops", "cloud_infrastructure"],
    conversationStyle: ["deep_technical", "brainstorming"],
    availability: ["lunch", "afternoon", "evening"],
  },
  {
    id: "lena-brooks",
    name: "Lena Brooks",
    role: "Founder",
    company: "PocketOps",
    bio: "Startup founder looking for design and engineering collaborators.",
    goals: ["find_collaborators", "hire_talent", "meet_founders"],
    topics: ["startups", "devops", "design_systems", "ai_agents"],
    conversationStyle: ["startup_business", "brainstorming"],
    availability: ["morning", "lunch", "evening"],
  },
  {
    id: "chris-morgan",
    name: "Chris Morgan",
    role: "Junior Developer",
    company: "Open Source Contributor",
    bio: "Frontend developer looking for a first product engineering role.",
    goals: ["find_job", "learn_technical_skills"],
    topics: ["react", "design_systems", "ai_agents", "data_visualization"],
    conversationStyle: ["career_advice", "mentorship", "deep_technical"],
    availability: ["morning", "lunch", "afternoon"],
  },
  {
    id: "elena-garcia",
    name: "Elena Garcia",
    role: "Senior Engineer",
    company: "ChartWorks",
    bio: "Data visualization engineer building exploratory analytics tools.",
    goals: ["find_collaborators", "mentor_others"],
    topics: ["data_visualization", "react", "databases", "design_systems"],
    conversationStyle: ["deep_technical", "mentorship"],
    availability: ["afternoon", "evening"],
  },
  {
    id: "tyler-nguyen",
    name: "Tyler Nguyen",
    role: "Student",
    company: "State University",
    bio: "Computer science student exploring AI agents and infra careers.",
    goals: ["find_job", "learn_technical_skills", "meet_founders"],
    topics: ["ai_agents", "cloud_infrastructure", "react", "databases"],
    conversationStyle: ["career_advice", "casual_social", "mentorship"],
    availability: ["morning", "lunch"],
  },
  {
    id: "fatima-alvarez",
    name: "Fatima Alvarez",
    role: "Designer",
    company: "Studio North",
    bio: "Product designer shaping AI workflows for creative teams.",
    goals: ["find_collaborators", "find_users_customers"],
    topics: ["design_systems", "ai_agents", "audio_tech", "startups"],
    conversationStyle: ["brainstorming", "casual_social", "startup_business"],
    availability: ["lunch", "afternoon", "evening"],
  },
  {
    id: "ben-rosen",
    name: "Ben Rosen",
    role: "Product Manager",
    company: "Atlas DB",
    bio: "PM working on database observability and developer education.",
    goals: ["explore_tools_vendors", "find_users_customers", "learn_technical_skills"],
    topics: ["databases", "cloud_infrastructure", "data_visualization", "devops"],
    conversationStyle: ["startup_business", "deep_technical"],
    availability: ["morning", "afternoon"],
  },
  {
    id: "zoe-kim",
    name: "Zoe Kim",
    role: "Junior Developer",
    company: "Freelance Builder",
    bio: "React developer experimenting with design systems and audio apps.",
    goals: ["find_job", "find_collaborators", "learn_technical_skills"],
    topics: ["react", "design_systems", "audio_tech", "startups"],
    conversationStyle: ["career_advice", "brainstorming"],
    availability: ["lunch", "evening"],
  },
  {
    id: "marcus-wright",
    name: "Marcus Wright",
    role: "Founder",
    company: "HarborSec",
    bio: "Founder building cybersecurity compliance tooling for startups.",
    goals: ["hire_talent", "find_users_customers", "meet_founders"],
    topics: ["cybersecurity", "startups", "cloud_infrastructure", "devops"],
    conversationStyle: ["startup_business", "casual_social"],
    availability: ["morning", "afternoon", "evening"],
  },
  {
    id: "rachel-stein",
    name: "Rachel Stein",
    role: "Recruiter",
    company: "Launchpad People",
    bio: "Connecting early-career engineers with founder-led teams.",
    goals: ["hire_talent", "meet_founders"],
    topics: ["startups", "react", "cloud_infrastructure", "design_systems"],
    conversationStyle: ["career_advice", "casual_social", "mentorship"],
    availability: ["lunch", "afternoon"],
  },
];

export const attendees = baseAttendees.map((attendee) => {
  const [education, currentRole, email] = profileExtras[attendee.id];
  const bookedSlots = bookedById[attendee.id] ?? [];

  return {
    ...attendee,
    avatarUrl: avatarFor(attendee.name, attendee.id),
    education,
    currentRole,
    availableSlots: availableSlotsFor(attendee.availability, bookedSlots),
    bookedSlots,
    pendingMeetingRequests: [],
    contact: {
      email,
      linkedin: `https://linkedin.com/in/${attendee.id}`,
      github: `https://github.com/${attendee.id.replaceAll("-", "")}`,
      website: `https://${attendee.company.toLowerCase().replaceAll(" ", "").replaceAll(".", "")}.example`,
      other: attendee.role === "Founder" ? "Open to intros after lunch" : "",
    },
  };
});
