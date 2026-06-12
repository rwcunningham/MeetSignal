import { useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import EventCard from "./EventCard";

export default function EventsView({ events, attendees, currentUser, onToggleSignup }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const activeEvent = selectedEvent ? events.find((event) => event.id === selectedEvent.id) : null;

  return (
    <section className="events-view">
      <div className="section-heading feed-heading">
        <div>
          <span className="eyebrow">Conference Sessions</span>
          <h2>Build your day around talks, breaks, and the right coffee chats.</h2>
        </div>
      </div>
      <div className="event-list">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            attendees={attendees}
            signedUp={event.attendees.includes(currentUser.id)}
            onToggle={onToggleSignup}
            onDetails={setSelectedEvent}
          />
        ))}
      </div>
      {activeEvent && (
        <Dialog title={activeEvent.title} onClose={() => setSelectedEvent(null)} width={560} className="mobile-safe-dialog">
          <div className="dialog-content">
            <p>{activeEvent.description}</p>
            <div className="profile-facts">
              <div><dt>Time</dt><dd>{activeEvent.startTime} - {activeEvent.endTime}</dd></div>
              <div><dt>Location</dt><dd>{activeEvent.location}</dd></div>
              <div><dt>Speakers</dt><dd>{activeEvent.speakers.join(", ") || "Open networking"}</dd></div>
              <div><dt>Signed up</dt><dd>{activeEvent.attendees.length} / {activeEvent.capacity}</dd></div>
            </div>
            <div className="signed-list">
              {activeEvent.attendees.slice(0, 8).map((id) => {
                const person = attendees.find((item) => item.id === id);
                return person ? <span key={id}>{person.name}</span> : null;
              })}
            </div>
          </div>
          <DialogActionsBar>
            <Button onClick={() => setSelectedEvent(null)}>Close</Button>
            <Button themeColor="primary" onClick={() => onToggleSignup(activeEvent)}>
              {activeEvent.attendees.includes(currentUser.id) ? "Un-sign up" : "RSVP"}
            </Button>
          </DialogActionsBar>
        </Dialog>
      )}
    </section>
  );
}
