import { useState } from "react";
import { Button, Chip } from "@progress/kendo-react-buttons";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { ProgressBar } from "@progress/kendo-react-progressbars";
import { CalendarClock, CheckCircle2, HelpCircle, MessageSquare, UserRound, XCircle } from "lucide-react";
import { availabilityOptions } from "../data/attendees";
import FollowButton from "./FollowButton";

const availabilityLabel = Object.fromEntries(availabilityOptions.map((slot) => [slot.id, slot.label]));

export default function MatchCard({
  match,
  onExplain,
  onMeet,
  onProfile,
  onMessage,
  onToggleFollow,
  following,
  requestSent,
  mutualSlots,
}) {
  const [status, setStatus] = useState("neutral");
  const overlap = match.availabilityOverlapSlots.map((slot) => availabilityLabel[slot]).join(", ");
  const bestSlot = mutualSlots[0];

  return (
    <Card className={`match-card status-${requestSent ? "meet" : status}`}>
      <CardBody>
        <div className="match-card-header">
          <button className="person-button" type="button" onClick={() => onProfile(match.attendee)}>
            <img src={match.attendee.avatarUrl} alt="" />
            <span>
              <h3>{match.attendee.name}</h3>
              <p>
                {match.attendee.role} · {match.attendee.company}
              </p>
            </span>
          </button>
          <div className="score-stack">
            <div className="score-badge">{match.matchPercent}%</div>
            <p>
              <CalendarClock size={14} /> {mutualSlots.length} mutual openings
            </p>
          </div>
        </div>

        <ProgressBar value={match.matchPercent} labelVisible={false} />
        <p className="match-reason">{match.reasons}</p>

        <div className="chip-row">
          {match.sharedTopics.length ? (
            match.sharedTopics.map((topic) => <Chip key={topic} text={topic} themeColor="info" />)
          ) : (
            <Chip text="Complementary goals" themeColor="success" />
          )}
        </div>

        <div className="opener">
          <span>Suggested opener</span>
          <p>{match.suggestedOpener}</p>
        </div>

        <div className="availability-line">
          <strong>Overlap:</strong> {overlap || "No exact overlap"}
          {bestSlot && <span> · Best time: {bestSlot}</span>}
        </div>

        <div className="match-actions">
          <FollowButton following={following} onToggle={() => onToggleFollow(match.attendee)} />
          <Button fillMode="outline" onClick={() => onMessage(match.attendee)}>
            <MessageSquare size={16} /> Message
          </Button>
          <Button themeColor="success" onClick={() => onMeet(match)} disabled={requestSent}>
            <CheckCircle2 size={16} /> {requestSent ? "Request sent" : "I want to meet"}
          </Button>
          <Button fillMode="flat" onClick={() => setStatus("nope")}>
            <XCircle size={16} /> Not relevant
          </Button>
          <Button fillMode="flat" onClick={() => onProfile(match.attendee)}>
            <UserRound size={16} /> Profile
          </Button>
          <Button fillMode="flat" onClick={() => onExplain(match)}>
            <HelpCircle size={16} /> Why this match?
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
