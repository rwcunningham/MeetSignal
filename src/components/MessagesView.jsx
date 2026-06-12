import { useMemo, useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { Input } from "@progress/kendo-react-inputs";
import { Avatar } from "@progress/kendo-react-layout";
import { CalendarClock, Send, Share2 } from "lucide-react";
import SuggestMeetingDialog from "./SuggestMeetingDialog";

function messageTime() {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}

function MeetingRequestMessage({ message, mine, onAccept, onDecline, onPropose }) {
  return (
    <div className={`meeting-message ${mine ? "mine" : ""}`}>
      <strong>Meeting request</strong>
      <span>{message.slot}</span>
      <small>Status: {message.status}</small>
      {message.status === "pending" && !mine && (
        <div className="message-actions">
          <Button themeColor="success" onClick={() => onAccept(message.id, message.slot)}>
            Accept
          </Button>
          <Button fillMode="outline" onClick={() => onDecline(message.id)}>
            Decline
          </Button>
          <Button fillMode="flat" onClick={() => onPropose(message.id)}>
            Propose alternative
          </Button>
        </div>
      )}
    </div>
  );
}

export default function MessagesView({
  currentUser,
  attendees,
  conversations,
  events = [],
  selectedAttendeeId,
  sharedContacts,
  onSelectConversation,
  onSendMessage,
  onSuggestMeeting,
  onUpdateMeeting,
  onShareContact,
}) {
  const [draft, setDraft] = useState("");
  const [suggestAttendee, setSuggestAttendee] = useState(null);
  const attendeeById = useMemo(
    () => Object.fromEntries(attendees.map((attendee) => [attendee.id, attendee])),
    [attendees],
  );
  const selectedConversation =
    conversations.find((conversation) => conversation.attendeeId === selectedAttendeeId) ?? conversations[0];
  const selectedAttendee = attendeeById[selectedConversation?.attendeeId];

  const send = () => {
    if (!draft.trim() || !selectedAttendee) return;
    onSendMessage(selectedAttendee.id, {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      body: draft.trim(),
      timestamp: messageTime(),
      type: "text",
    });
    setDraft("");
  };

  return (
    <section className="messages-view">
      <div className="section-heading compact-heading">
        <span className="eyebrow">Messages</span>
        <h2>Keep the conversation moving.</h2>
      </div>

      <Card className="messages-shell">
        <CardBody>
          <aside className="conversation-list">
            {conversations.map((conversation) => {
              const attendee = attendeeById[conversation.attendeeId];
              const active = conversation.id === selectedConversation?.id;
              return (
                <button
                  className={`conversation-item ${active ? "active" : ""}`}
                  key={conversation.id}
                  type="button"
                  onClick={() => onSelectConversation(attendee.id)}
                >
                  <Avatar type="image">
                    <img src={attendee.avatarUrl} alt="" />
                  </Avatar>
                  <span>
                    <strong>{attendee.name}</strong>
                    <small>{attendee.role}</small>
                  </span>
                </button>
              );
            })}
          </aside>

          <section className="message-thread">
            {selectedAttendee && (
              <div className="thread-header">
                <button className="person-button" type="button" onClick={() => onSelectConversation(selectedAttendee.id)}>
                  <Avatar type="image">
                    <img src={selectedAttendee.avatarUrl} alt="" />
                  </Avatar>
                  <span>
                    <strong>{selectedAttendee.name}</strong>
                    <small>{selectedAttendee.company}</small>
                  </span>
                </button>
                <div className="thread-actions">
                  <Button fillMode="outline" onClick={() => setSuggestAttendee(selectedAttendee)}>
                    <CalendarClock size={16} /> Suggest Meeting Time
                  </Button>
                  <Button fillMode="flat" onClick={() => onShareContact(selectedAttendee)}>
                    <Share2 size={16} /> Share Contact Info
                  </Button>
                </div>
              </div>
            )}

            <div className="message-list">
              {selectedConversation?.messages.map((message) => {
                const mine = message.senderId === currentUser.id;
                return (
                  <div className={`message-bubble ${mine ? "mine" : ""}`} key={message.id}>
                    {message.type === "meeting_request" ? (
                      <MeetingRequestMessage
                        message={message}
                        mine={mine}
                        onAccept={(messageId, slot) => onUpdateMeeting(selectedAttendee.id, messageId, "accepted", slot)}
                        onDecline={(messageId) => onUpdateMeeting(selectedAttendee.id, messageId, "declined")}
                        onPropose={(messageId) => onUpdateMeeting(selectedAttendee.id, messageId, "proposed", "3:30 PM")}
                      />
                    ) : (
                      <>
                        <p>{message.body}</p>
                        <small>
                          {mine ? currentUser.name : selectedAttendee.name} · {message.timestamp}
                        </small>
                      </>
                    )}
                  </div>
                );
              })}
              {sharedContacts[selectedAttendee?.id] && (
                <div className="shared-contact-card">
                  <strong>Contact info shared</strong>
                  <span>Your email, LinkedIn, GitHub, and website are visible in this thread.</span>
                </div>
              )}
            </div>

            <div className="message-composer">
              <Input
                value={draft}
                onChange={(event) => setDraft(event.value)}
                placeholder={`Message ${selectedAttendee?.name ?? "an attendee"}`}
                onKeyDown={(event) => {
                  if (event.key === "Enter") send();
                }}
              />
              <Button themeColor="primary" onClick={send}>
                <Send size={16} /> Send
              </Button>
            </div>
          </section>
        </CardBody>
      </Card>

      <SuggestMeetingDialog
        currentUser={currentUser}
        attendee={suggestAttendee}
        events={events}
        conversations={conversations}
        onCancel={() => setSuggestAttendee(null)}
        onSend={(attendee, slot) => {
          onSuggestMeeting(attendee, slot);
          setSuggestAttendee(null);
        }}
      />
    </section>
  );
}
