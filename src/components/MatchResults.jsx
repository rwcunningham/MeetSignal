import { useState } from "react";
import { Button, Chip } from "@progress/kendo-react-buttons";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { RefreshCw } from "lucide-react";
import { goals, topics } from "../data/attendees";
import MatchCard from "./MatchCard";
import MatchDetailsDialog from "./MatchDetailsDialog";
import MeetingInterestDialog from "./MeetingInterestDialog";
import { findMutualAvailableSlots } from "../utils/matching";

const topicLabel = Object.fromEntries(topics.map((topic) => [topic.id, topic.label]));
const goalLabel = Object.fromEntries(goals.map((goal) => [goal.id, goal.label]));

export default function MatchResults({
  currentUser,
  matches,
  meetingRequests,
  onEditSurvey,
  onOpenProfile,
  onMessage,
  onToggleFollow,
  follows,
  onSubmitMeetRequest,
}) {
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [meetingMatch, setMeetingMatch] = useState(null);

  return (
    <section className="matches-view">
      <div className="section-heading match-heading">
        <div>
          <span className="eyebrow">Top recommendations</span>
          <h2>{currentUser.name}, these are your best hallway conversations.</h2>
        </div>
        <Button fillMode="outline" onClick={onEditSurvey}>
          <RefreshCw size={16} /> Edit survey
        </Button>
      </div>

      <Card className="profile-summary">
        <CardBody>
          <div>
            <strong>{currentUser.role}</strong>
            <span>{currentUser.hopes || "Looking for sharp, useful conference conversations."}</span>
          </div>
          <div className="chip-row">
            {currentUser.topics.map((topic) => (
              <Chip key={topic} text={topicLabel[topic]} />
            ))}
            {currentUser.goals.slice(0, 2).map((goal) => (
              <Chip key={goal} text={goalLabel[goal]} themeColor="success" />
            ))}
          </div>
        </CardBody>
      </Card>

      {matches.length ? (
        <div className="match-grid">
          {matches.map((match) => (
            <MatchCard
              key={match.attendee.id}
              match={match}
              mutualSlots={findMutualAvailableSlots(currentUser, match.attendee)}
              requestSent={meetingRequests.some((request) => request.attendeeId === match.attendee.id)}
              following={follows.some((follow) => follow.followerId === currentUser.id && follow.followeeId === match.attendee.id)}
              onExplain={setSelectedMatch}
              onMeet={setMeetingMatch}
              onProfile={onOpenProfile}
              onMessage={onMessage}
              onToggleFollow={onToggleFollow}
            />
          ))}
        </div>
      ) : (
        <Card className="empty-card">
          <CardBody>No matches yet. Add a few interests and availability windows to begin.</CardBody>
        </Card>
      )}

      <MatchDetailsDialog match={selectedMatch} onClose={() => setSelectedMatch(null)} />
      <MeetingInterestDialog
        match={meetingMatch}
        onCancel={() => setMeetingMatch(null)}
        onSubmit={(match, message) => {
          onSubmitMeetRequest(match, message);
          setMeetingMatch(null);
        }}
      />
    </section>
  );
}
