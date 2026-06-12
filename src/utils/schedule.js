import { conferenceTimeSlots } from "../data/attendees";

function minutes(time) {
  const [clock, meridiem] = time.split(" ");
  const [rawHour, rawMinute] = clock.split(":").map(Number);
  const hour = (rawHour % 12) + (meridiem === "PM" ? 12 : 0);
  return hour * 60 + rawMinute;
}

export function eventSlots(event) {
  const start = minutes(event.startTime);
  const end = minutes(event.endTime);
  return conferenceTimeSlots.filter((slot) => {
    const value = minutes(slot);
    return value >= start && value < end;
  });
}

export function getUserScheduledEvents(userId, events) {
  return events.filter((event) => event.attendees.includes(userId));
}

export function getUserMeetings(userId, conversations = []) {
  return conversations
    .filter((conversation) => conversation.attendeeId === userId || userId === "current-user")
    .flatMap((conversation) =>
      conversation.messages
        .filter((message) => message.type === "meeting_request" && message.status !== "declined")
        .map((message) => ({ ...message, attendeeId: conversation.attendeeId })),
    );
}

export function getBusySlots(user, events, pendingMessages = []) {
  const eventBusy = getUserScheduledEvents(user.id, events).flatMap(eventSlots);
  const pending = pendingMessages
    .filter((message) => message.type === "meeting_request" && message.status !== "declined")
    .map((message) => message.slot);
  return new Set([...(user.bookedSlots ?? []), ...(user.pendingMeetingRequests ?? []).map((request) => request.slot), ...eventBusy, ...pending]);
}

export function getFreeSlots(user, events, pendingMessages = []) {
  const busy = getBusySlots(user, events, pendingMessages);
  return (user.availableSlots ?? conferenceTimeSlots).filter((slot) => !busy.has(slot));
}

export function findMutualFreeSlots(userA, userB, events, messagesA = [], messagesB = []) {
  const bFree = new Set(getFreeSlots(userB, events, messagesB));
  return getFreeSlots(userA, events, messagesA).filter((slot) => bFree.has(slot));
}

export function suggestBestMeetingTimes(userA, userB, events, messagesA = [], messagesB = []) {
  const preferred = new Set(["11:30 AM", "12:00 PM", "12:30 PM", "4:30 PM", "5:00 PM"]);
  return findMutualFreeSlots(userA, userB, events, messagesA, messagesB).sort((a, b) => {
    const preferredDelta = Number(preferred.has(b)) - Number(preferred.has(a));
    return preferredDelta || minutes(a) - minutes(b);
  });
}

export function formatSlotRange(slot) {
  const index = conferenceTimeSlots.indexOf(slot);
  const next = conferenceTimeSlots[index + 1];
  return next ? `${slot} - ${next}` : slot;
}
