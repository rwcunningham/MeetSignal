import { Button, Chip } from "@progress/kendo-react-buttons";
import { Avatar, Card, CardBody } from "@progress/kendo-react-layout";

export default function EventCard({ event, attendees, signedUp, onToggle, onDetails }) {
  const preview = event.attendees.slice(0, 4).map((id) => attendees.find((person) => person.id === id)).filter(Boolean);

  return (
    <Card className="event-card">
      <CardBody>
        <div className="event-card-top">
          <div>
            <Chip text={event.type} themeColor="info" />
            <h3>{event.title}</h3>
            <p>{event.startTime} - {event.endTime} · {event.location}</p>
          </div>
          <Button themeColor={signedUp ? "primary" : "base"} fillMode={signedUp ? "solid" : "outline"} onClick={() => onToggle(event)}>
            {signedUp ? "Signed Up" : "RSVP"}
          </Button>
        </div>
        <p>{event.description}</p>
        <div className="chip-row">
          {event.tags.map((tag) => <Chip key={tag} text={tag} />)}
        </div>
        <div className="event-attendees">
          <div className="avatar-stack">
            {preview.map((person) => (
              <Avatar key={person.id} type="image">
                <img src={person.avatarUrl} alt="" />
              </Avatar>
            ))}
          </div>
          <span>{event.attendees.length} signed up</span>
          <Button fillMode="flat" onClick={() => onDetails(event)}>Details</Button>
        </div>
      </CardBody>
    </Card>
  );
}
