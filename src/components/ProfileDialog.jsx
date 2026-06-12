import { useState } from "react";
import { Button, Chip } from "@progress/kendo-react-buttons";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import { Avatar } from "@progress/kendo-react-layout";
import { conversationStyles, goals, topics } from "../data/attendees";
import { formatSlotRange, getFreeSlots, getUserMeetings } from "../utils/schedule";
import FollowButton from "./FollowButton";
import ProfilePictureUploader from "./ProfilePictureUploader";

const labels = (source) => Object.fromEntries(source.map((item) => [item.id, item.label]));
const topicLabel = labels(topics);
const goalLabel = labels(goals);
const styleLabel = labels(conversationStyles);

export default function ProfileDialog({
  attendee,
  contactShared,
  currentUserId,
  following,
  posts = [],
  comments = [],
  likes = [],
  events = [],
  conversations = [],
  onDeletePost,
  onDeleteComment,
  onToggleEventSignup,
  onChangeAvatar,
  onViewPost,
  onViewEvent,
  onClose,
  onShareContact,
  onToggleFollow,
  onMessage,
}) {
  const [viewingPost, setViewingPost] = useState(null);
  const [viewingEvent, setViewingEvent] = useState(null);
  const [activeProfileTab, setActiveProfileTab] = useState("about");
  if (!attendee) return null;
  const isMe = attendee.id === currentUserId;
  const myPosts = posts.filter((post) => post.authorId === attendee.id);
  const myComments = comments.filter((comment) => comment.authorId === attendee.id);
  const myEvents = events.filter((event) => event.attendees.includes(attendee.id));
  const myMeetings = getUserMeetings(attendee.id, conversations);
  const postById = Object.fromEntries(posts.map((post) => [post.id, post]));
  const freeSlots = getFreeSlots(attendee, events, isMe ? myMeetings : []);
  const postStats = (postId) => ({
    likes: likes.filter((like) => like.postId === postId).length,
    comments: comments.filter((comment) => comment.postId === postId).length,
  });
  const profileTabs = [
    { id: "about", label: "About" },
    { id: "posts", label: isMe ? "My Posts" : "Posts" },
    ...(isMe ? [{ id: "comments", label: "My Comments" }] : []),
    { id: "events", label: isMe ? "My Events" : "Events" },
    { id: "freeTimes", label: "Free Times" },
  ];

  return (
    <Dialog title={attendee.name} onClose={onClose} width={720} className="profile-modal">
      <div className="profile-dialog">
        {isMe && onChangeAvatar ? (
          <ProfilePictureUploader user={attendee} onChangeAvatar={onChangeAvatar} />
        ) : (
          <div className="profile-hero">
            <Avatar type="image" size="large">
              <img src={attendee.avatarUrl} alt="" />
            </Avatar>
            <div>
              <h3>{attendee.name}</h3>
              <p>
                {attendee.currentRole || attendee.role} · {attendee.company}
              </p>
            </div>
          </div>
        )}
        <div className="profile-tab-buttons" role="tablist" aria-label="Profile sections">
          {profileTabs.map((tab) => (
            <Button
              key={tab.id}
              role="tab"
              aria-selected={activeProfileTab === tab.id}
              className={activeProfileTab === tab.id ? "active" : ""}
              fillMode={activeProfileTab === tab.id ? "solid" : "outline"}
              themeColor={activeProfileTab === tab.id ? "primary" : "base"}
              onClick={() => setActiveProfileTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <div className="profile-tab-panel" role="tabpanel">
          {activeProfileTab === "about" && (
            <div className="profile-pane">
              <p>{attendee.bio}</p>
              <dl className="profile-facts">
                <div>
                  <dt>Education</dt>
                  <dd>{attendee.education}</dd>
                </div>
                <div>
                  <dt>Availability</dt>
                  <dd>{attendee.availableSlots?.length ?? 0} openings today</dd>
                </div>
              </dl>
              <div className="chip-row">
                {attendee.topics.map((topic) => <Chip key={topic} text={topicLabel[topic]} />)}
              </div>
              <div className="chip-row">
                {attendee.goals.map((goal) => <Chip key={goal} text={goalLabel[goal]} themeColor="success" />)}
              </div>
              <div className="chip-row">
                {attendee.conversationStyle.map((style) => <Chip key={style} text={styleLabel[style]} themeColor="info" />)}
              </div>
              {contactShared && (
                <dl className="profile-facts">
                  <div>
                    <dt>Email</dt>
                    <dd>{attendee.contact.email}</dd>
                  </div>
                  <div>
                    <dt>Website</dt>
                    <dd>{attendee.contact.website}</dd>
                  </div>
                </dl>
              )}
            </div>
          )}

          {activeProfileTab === "posts" && (
              <div className="profile-pane profile-list">
                {myPosts.length ? myPosts.map((post) => {
                  const stats = postStats(post.id);
                  return (
                    <div className="profile-list-item" key={post.id}>
                      <strong>{post.title}</strong>
                      {post.imageUrl && <img className="profile-post-image" src={post.imageUrl} alt="" />}
                      <p>{post.body}</p>
                      <small>{new Date(post.createdAt).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</small>
                      <small>{stats.likes} likes · {stats.comments} comments</small>
                      <div className="profile-item-actions">
                        <Button fillMode="outline" onClick={() => setViewingPost(post)}>View</Button>
                        {isMe && <Button fillMode="flat" onClick={() => onDeletePost(post)}>Delete</Button>}
                      </div>
                    </div>
                  );
                }) : <div className="privacy-note">{isMe ? "You haven’t posted yet." : "This attendee hasn’t posted yet."}</div>}
              </div>
          )}

          {activeProfileTab === "comments" && isMe && (
              <div className="profile-pane profile-list">
                {myComments.length ? myComments.map((comment) => {
                  const relatedPost = postById[comment.postId];
                  return (
                    <div className="profile-list-item" key={comment.id}>
                      <strong>{relatedPost?.title ?? "Deleted post"}</strong>
                      <p>{comment.body}</p>
                      <small>{comment.createdAt}</small>
                      <small>{comment.likedBy?.length ?? 0} likes</small>
                      <div className="profile-item-actions">
                        {relatedPost && (
                          <Button fillMode="outline" onClick={() => setViewingPost(relatedPost)}>View Post</Button>
                        )}
                        <Button fillMode="flat" onClick={() => onDeleteComment(comment)}>Delete</Button>
                      </div>
                    </div>
                  );
                }) : <div className="privacy-note">You haven’t commented yet.</div>}
              </div>
          )}

          {activeProfileTab === "events" && (
            <div className="profile-pane profile-list">
              {myEvents.length ? myEvents.map((event) => (
                <div className="profile-list-item" key={event.id}>
                  <strong>{event.title}</strong>
                  <p>{event.type} · {event.location}</p>
                  <p>{event.startTime} - {event.endTime}</p>
                  <p>{event.speakers?.length ? `Speakers: ${event.speakers.join(", ")}` : "Open networking block"}</p>
                  <small>{event.attendees.length} signed up</small>
                  <div className="profile-item-actions">
                    <Button fillMode="outline" onClick={() => setViewingEvent(event)}>View Event</Button>
                    {isMe && <Button fillMode="flat" onClick={() => onToggleEventSignup(event)}>Unregister</Button>}
                  </div>
                </div>
              )) : <div className="privacy-note">You haven’t signed up for any sessions yet.</div>}
              {isMe && myMeetings.length > 0 && (
                <div className="profile-list-item">
                  <strong>My Meetings</strong>
                  {myMeetings.map((meeting) => <p key={meeting.id}>{meeting.slot} · {meeting.status}</p>)}
                </div>
              )}
            </div>
          )}

          {activeProfileTab === "freeTimes" && (
            <div className="profile-pane">
              <div className="free-times-panel">
                <strong>Free Times Today</strong>
                {freeSlots.length ? (
                  <div className="free-time-list">
                    {freeSlots.map((slot) => (
                      <div className="free-time-item" key={slot}>
                        <strong>{formatSlotRange(slot)}</strong>
                        <span>Open for coffee chat</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="privacy-note">No open slots left today.</div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      {viewingPost && (
        <Dialog title={viewingPost.title} onClose={() => setViewingPost(null)} width={520} className="mobile-safe-dialog">
          <div className="dialog-content">
            {viewingPost.imageUrl && <img className="profile-post-image" src={viewingPost.imageUrl} alt="" />}
            <p>{viewingPost.body}</p>
            <small>{new Date(viewingPost.createdAt).toLocaleString()}</small>
          </div>
          <DialogActionsBar>
            <Button themeColor="primary" onClick={() => setViewingPost(null)}>Close</Button>
          </DialogActionsBar>
        </Dialog>
      )}
      {viewingEvent && (
        <Dialog title={viewingEvent.title} onClose={() => setViewingEvent(null)} width={520} className="mobile-safe-dialog">
          <div className="dialog-content">
            <p>{viewingEvent.description}</p>
            <dl className="profile-facts">
              <div><dt>Type</dt><dd>{viewingEvent.type}</dd></div>
              <div><dt>Location</dt><dd>{viewingEvent.location}</dd></div>
              <div><dt>Time</dt><dd>{viewingEvent.startTime} - {viewingEvent.endTime}</dd></div>
              <div><dt>Signed up</dt><dd>{viewingEvent.attendees.length}</dd></div>
            </dl>
          </div>
          <DialogActionsBar>
            <Button themeColor="primary" onClick={() => setViewingEvent(null)}>Close</Button>
          </DialogActionsBar>
        </Dialog>
      )}
      <DialogActionsBar>
        {attendee.id !== currentUserId && (
          <FollowButton following={following} onToggle={() => onToggleFollow(attendee)} />
        )}
        {attendee.id !== currentUserId && (
          <Button fillMode="outline" onClick={() => onMessage(attendee)}>
            Message
          </Button>
        )}
        {attendee.id !== currentUserId && (
          <Button fillMode="outline" onClick={() => onShareContact(attendee)}>
            Share Contact Info
          </Button>
        )}
        <Button themeColor="primary" onClick={onClose}>
          Close
        </Button>
      </DialogActionsBar>
    </Dialog>
  );
}
