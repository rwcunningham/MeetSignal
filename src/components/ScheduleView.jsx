import { Card, CardBody } from "@progress/kendo-react-layout";
import { conferenceTimeSlots } from "../data/attendees";
import { eventSlots, getUserScheduledEvents, suggestBestMeetingTimes } from "../utils/schedule";

export default function ScheduleView({ currentUser, attendees, events, conversations }) {
  const myEvents = getUserScheduledEvents(currentUser.id, events);
  const eventBySlot = new Map();
  myEvents.forEach((event) => eventSlots(event).forEach((slot) => eventBySlot.set(slot, event)));
  const meetings = conversations.flatMap((conversation) =>
    conversation.messages
      .filter((message) => message.type === "meeting_request" && message.status !== "declined")
      .map((message) => ({ ...message, attendeeId: conversation.attendeeId })),
  );
  const meetingBySlot = new Map(meetings.map((meeting) => [meeting.slot, meeting]));
  const topMatch = attendees[0];
  const suggestions = topMatch ? suggestBestMeetingTimes(currentUser, topMatch, events) : [];

  return (
    <section className="schedule-view">
      <div className="section-heading">
        <span className="eyebrow">My Schedule</span>
        <h2>Your conference day, with free time surfaced for meetings.</h2>
      </div>
      <Card className="schedule-suggestions">
        <CardBody>
          <strong>Best coffee-chat windows</strong>
          <div className="slot-list">
            {suggestions.slice(0, 5).map((slot) => <span key={slot}>{slot}</span>)}
          </div>
        </CardBody>
      </Card>
      <div className="agenda-list">
        {conferenceTimeSlots.map((slot) => {
          const event = eventBySlot.get(slot);
          const meeting = meetingBySlot.get(slot);
          const attendee = meeting ? attendees.find((person) => person.id === meeting.attendeeId) : null;
          return (
            <Card key={slot} className={`agenda-card ${event ? "session" : meeting ? "meeting" : "free"}`}>
              <CardBody>
                <time>{slot}</time>
                {event ? (
                  <div><strong>{event.title}</strong><span>{event.type} · {event.location}</span></div>
                ) : meeting ? (
                  <div><strong>{meeting.status === "accepted" ? "Confirmed" : "Pending"} meeting</strong><span>{attendee?.name ?? "Attendee"}</span></div>
                ) : (
                  <div><strong>Free</strong><span>Open for a coffee chat or expo walk.</span></div>
                )}
              </CardBody>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
