export const initialPosts = [
  {
    id: "post-maya-agents",
    authorId: "maya-chen",
    title: "What is still missing from AI devtools?",
    body: "I keep hearing that agent UX is either too magic or too manual. I would love to compare notes with builders working on onboarding, code review, or evals.",
    imageUrl: "",
    createdAt: "2026-06-11T10:20:00",
  },
  {
    id: "post-jordan-react",
    authorId: "jordan-lee",
    title: "React in production hallway chat",
    body: "If anyone wants to talk about scaling React apps alongside cloud infra constraints, I am around after lunch. Especially curious about data-heavy interfaces.",
    imageUrl: "",
    createdAt: "2026-06-11T09:50:00",
  },
  {
    id: "post-priya-portfolios",
    authorId: "priya-shah",
    title: "Portfolio signal that actually helps candidates",
    body: "A small polished project with clear tradeoffs beats five unfinished repos. Happy to review junior frontend portfolios during the afternoon break.",
    imageUrl: "",
    createdAt: "2026-06-11T11:05:00",
  },
  {
    id: "post-alex-audio",
    authorId: "alex-rivera",
    title: "Audio interfaces for agents",
    body: "Voice is still awkward for precise developer workflows, but great for brainstorming. I am looking for people thinking about hybrid audio/text interfaces.",
    imageUrl: "",
    createdAt: "2026-06-11T08:45:00",
  },
  {
    id: "post-fatima-design",
    authorId: "fatima-alvarez",
    title: "Design systems and AI workflows",
    body: "The most interesting design systems conversations here are about judgment, not components. How should products reveal what an agent decided and why?",
    imageUrl: "",
    createdAt: "2026-06-11T10:55:00",
  },
];

export const initialPostLikes = [
  { postId: "post-maya-agents", userId: "jordan-lee" },
  { postId: "post-maya-agents", userId: "fatima-alvarez" },
  { postId: "post-jordan-react", userId: "chris-morgan" },
  { postId: "post-priya-portfolios", userId: "rachel-stein" },
  { postId: "post-priya-portfolios", userId: "chris-morgan" },
  { postId: "post-fatima-design", userId: "maya-chen" },
];

export const initialComments = [
  {
    id: "comment-maya-1",
    postId: "post-maya-agents",
    authorId: "jordan-lee",
    body: "The best eval conversations I have had start with onboarding failures, not benchmark scores.",
    createdAt: "10:31 AM",
    likedBy: ["current-user"],
  },
  {
    id: "comment-priya-1",
    postId: "post-priya-portfolios",
    authorId: "current-user",
    body: "I would love to hear what makes a React project feel production-ready.",
    createdAt: "11:10 AM",
    likedBy: [],
  },
  {
    id: "comment-fatima-1",
    postId: "post-fatima-design",
    authorId: "sam-taylor",
    body: "Agree. The audit trail is becoming part of the interface.",
    createdAt: "11:01 AM",
    likedBy: ["maya-chen"],
  },
];
