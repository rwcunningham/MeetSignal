import { availabilityOptions, conversationStyles, goals, topics } from "../data/attendees";

const goalIds = goals.map((goal) => goal.id);
const topicIds = topics.map((topic) => topic.id);
const styleIds = conversationStyles.map((style) => style.id);
const availabilityIds = availabilityOptions.map((slot) => slot.id);

const rolePairs = {
  "Junior Developer|Senior Engineer": 0.95,
  "Founder|Designer": 0.9,
  "Founder|Junior Developer": 0.82,
  "Founder|Senior Engineer": 0.86,
  "Recruiter|Junior Developer": 0.96,
  "Recruiter|Senior Engineer": 0.78,
  "Product Manager|Senior Engineer": 0.78,
  "Product Manager|Designer": 0.82,
  "Product Manager|Founder": 0.74,
  "Student|Senior Engineer": 0.86,
  "Student|Recruiter": 0.8,
  "Student|Founder": 0.7,
};

const complementaryGoals = [
  ["find_job", "hire_talent", 1],
  ["learn_technical_skills", "mentor_others", 0.95],
  ["find_users_customers", "Founder", 0.72],
  ["find_users_customers", "Product Manager", 0.68],
  ["explore_tools_vendors", "Founder", 0.66],
];

export function cosineSimilarity(vectorA, vectorB) {
  const dot = vectorA.reduce((sum, value, index) => sum + value * vectorB[index], 0);
  const magnitudeA = Math.sqrt(vectorA.reduce((sum, value) => sum + value * value, 0));
  const magnitudeB = Math.sqrt(vectorB.reduce((sum, value) => sum + value * value, 0));
  if (!magnitudeA || !magnitudeB) return 0;
  return dot / (magnitudeA * magnitudeB);
}

function vectorize(values, dictionary) {
  const selected = new Set(values ?? []);
  return dictionary.map((id) => (selected.has(id) ? 1 : 0));
}

function sharedValues(valuesA, valuesB) {
  const setB = new Set(valuesB ?? []);
  return (valuesA ?? []).filter((value) => setB.has(value));
}

function rolePairKey(roleA, roleB) {
  return [roleA, roleB].sort().join("|");
}

export function calculateTopicSimilarity(userA, userB) {
  return cosineSimilarity(vectorize(userA.topics, topicIds), vectorize(userB.topics, topicIds));
}

export function calculateGoalCompatibility(userA, userB) {
  const userGoals = new Set(userA.goals ?? []);
  const candidateGoals = new Set(userB.goals ?? []);
  const sameGoalScore = cosineSimilarity(vectorize(userA.goals, goalIds), vectorize(userB.goals, goalIds));

  const complementScores = complementaryGoals.map(([left, right, score]) => {
    const goalRoleMatch =
      (userGoals.has(left) && userB.role === right) ||
      (candidateGoals.has(left) && userA.role === right);
    const goalGoalMatch =
      (userGoals.has(left) && candidateGoals.has(right)) ||
      (userGoals.has(right) && candidateGoals.has(left));
    return goalRoleMatch || goalGoalMatch ? score : 0;
  });

  if (userGoals.has("find_collaborators") && candidateGoals.has("find_collaborators")) {
    complementScores.push(0.92);
  }

  return Math.max(sameGoalScore * 0.78, ...complementScores, 0);
}

export function calculateRoleComplementarity(userA, userB) {
  if (userA.role === userB.role) return 0.55;
  return rolePairs[rolePairKey(userA.role, userB.role)] ?? 0.62;
}

export function calculateConversationStyleMatch(userA, userB) {
  return cosineSimilarity(
    vectorize(userA.conversationStyle, styleIds),
    vectorize(userB.conversationStyle, styleIds),
  );
}

export function calculateAvailabilityOverlap(userA, userB) {
  return cosineSimilarity(
    vectorize(userA.availability, availabilityIds),
    vectorize(userB.availability, availabilityIds),
  );
}

export function calculateFinalMatchScore(userA, userB) {
  const topicSimilarity = calculateTopicSimilarity(userA, userB);
  const goalCompatibility = calculateGoalCompatibility(userA, userB);
  const roleComplementarity = calculateRoleComplementarity(userA, userB);
  const conversationStyleMatch = calculateConversationStyleMatch(userA, userB);
  const availabilityOverlap = calculateAvailabilityOverlap(userA, userB);

  const finalScore =
    0.4 * topicSimilarity +
    0.25 * goalCompatibility +
    0.15 * roleComplementarity +
    0.1 * conversationStyleMatch +
    0.1 * availabilityOverlap;

  return {
    finalScore,
    topicSimilarity,
    goalCompatibility,
    roleComplementarity,
    conversationStyleMatch,
    availabilityOverlap,
  };
}

function pickReason(userA, attendee, sharedTopicLabels) {
  if (sharedTopicLabels.length >= 2) {
    return `You both care about ${sharedTopicLabels.slice(0, 2).join(" and ")}, so the conversation has an immediate center of gravity.`;
  }
  if (userA.goals?.includes("find_job") && attendee.goals?.includes("hire_talent")) {
    return `${attendee.name} is actively hiring and tends to offer career-focused conversations.`;
  }
  if (userA.goals?.includes("learn_technical_skills") && attendee.goals?.includes("mentor_others")) {
    return `${attendee.name} is looking to mentor people around practical engineering problems.`;
  }
  return `${attendee.name}'s goals and role complement what you are hoping to get out of the event.`;
}

function openerFor(attendee, sharedTopicLabels) {
  const firstTopic = sharedTopicLabels[0];
  const topicLine = firstTopic ? ` how they think about ${firstTopic}` : " what conversation they hoped to have today";
  const templates = {
    Founder: `Ask ${attendee.name.split(" ")[0]} what still feels unsolved in their market.`,
    Recruiter: `Ask ${attendee.name.split(" ")[0]} what stands out when they meet conference candidates.`,
    "Senior Engineer": `Ask ${attendee.name.split(" ")[0]}${topicLine} in production.`,
    Designer: `Ask ${attendee.name.split(" ")[0]} where design taste changes the outcome of technical products.`,
    "Product Manager": `Ask ${attendee.name.split(" ")[0]} which user signal they trust most right now.`,
    "Junior Developer": `Ask ${attendee.name.split(" ")[0]} what they are building to stretch their skills.`,
    Student: `Ask ${attendee.name.split(" ")[0]} what they are most excited to learn next.`,
  };
  return templates[attendee.role] ?? `Ask ${attendee.name.split(" ")[0]}${topicLine}.`;
}

export function explainMatch(userA, attendee) {
  const scores = calculateFinalMatchScore(userA, attendee);
  const topicLabelsById = Object.fromEntries(topics.map((topic) => [topic.id, topic.label]));
  const sharedTopics = sharedValues(userA.topics, attendee.topics).map((id) => topicLabelsById[id]);
  const overlap = sharedValues(userA.availability, attendee.availability);

  return {
    attendee,
    ...scores,
    matchPercent: Math.round(scores.finalScore * 100),
    sharedTopics,
    availabilityOverlapSlots: overlap,
    reasons: pickReason(userA, attendee, sharedTopics),
    suggestedOpener: openerFor(attendee, sharedTopics),
  };
}

export function generateMatches(user, attendeePool, limit = 5) {
  return attendeePool
    .filter((attendee) => attendee.id !== user.id)
    .map((attendee) => explainMatch(user, attendee))
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, limit);
}

export function summarizeDirectory(attendeePool) {
  return attendeePool.map((attendee) => ({
    ...attendee,
    goalsText: attendee.goals.join(", "),
    topicsText: attendee.topics.join(", "),
    suggestedMatches: generateMatches(attendee, attendeePool, 3)
      .map((match) => `${match.attendee.name} (${match.matchPercent}%)`)
      .join(", "),
  }));
}

export function scoreAsPercent(value) {
  return `${Math.round(value * 100)}%`;
}

export function findMutualAvailableSlots(userA, userB) {
  const bookedA = new Set(userA.bookedSlots ?? []);
  const bookedB = new Set(userB.bookedSlots ?? []);
  const pendingA = new Set((userA.pendingMeetingRequests ?? []).map((request) => request.slot));
  const pendingB = new Set((userB.pendingMeetingRequests ?? []).map((request) => request.slot));
  const userBSlots = new Set(userB.availableSlots ?? []);

  return (userA.availableSlots ?? []).filter(
    (slot) => userBSlots.has(slot) && !bookedA.has(slot) && !bookedB.has(slot) && !pendingA.has(slot) && !pendingB.has(slot),
  );
}
