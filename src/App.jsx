import { useEffect, useMemo, useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import { attendees, conferenceTimeSlots } from "./data/attendees";
import { initialConversations, initialNotifications } from "./data/engagement";
import { initialComments, initialPostLikes, initialPosts } from "./data/mockPosts";
import { initialFollows } from "./data/mockFollows";
import { conferenceEvents } from "./data/mockEvents";
import { generateMatches } from "./utils/matching";
import { ensureDemoAccounts, createAccount, getSession, login, logout, saveAccountProfile } from "./utils/auth";
import AppHeader from "./components/AppHeader";
import IntroView from "./components/IntroView";
import SurveyView from "./components/SurveyView";
import MatchResults from "./components/MatchResults";
import OrganizerDashboard from "./components/OrganizerDashboard";
import MessagesView from "./components/MessagesView";
import ProfileDialog from "./components/ProfileDialog";
import FeedView from "./components/FeedView";
import SuggestMeetingDialog from "./components/SuggestMeetingDialog";
import AuthView from "./components/AuthView";
import EventsView from "./components/EventsView";
import ScheduleView from "./components/ScheduleView";
import AboutView from "./components/AboutView";


const defaultProfile = {
  id: "current-user",
  name: "You",
  role: "Junior Developer",
  company: "Conference Attendee",
  avatarUrl: "https://api.dicebear.com/9.x/initials/svg?seed=current-user&initials=YU",
  bio: "A conference attendee looking for practical conversations about building useful software.",
  education: "Self-directed builder",
  currentRole: "Frontend Developer",
  goals: ["find_job", "learn_technical_skills"],
  topics: ["ai_agents", "react", "design_systems"],
  conversationStyle: ["career_advice", "deep_technical"],
  availability: ["lunch", "afternoon"],
  availableSlots: ["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "3:00 PM", "4:00 PM"],
  bookedSlots: ["2:30 PM"],
  pendingMeetingRequests: [],
  contact: {
    email: "you@hallway.demo",
    linkedin: "https://linkedin.com/in/hallway-attendee",
    github: "https://github.com/hallway-attendee",
    website: "https://hallway-attendee.example",
    other: "Open to quick intros between sessions",
  },
  hopes: "",
};

const slotWindows = {
  morning: conferenceTimeSlots.slice(0, 6),
  lunch: conferenceTimeSlots.slice(6, 9),
  afternoon: conferenceTimeSlots.slice(9, 15),
  evening: conferenceTimeSlots.slice(15),
};

function slotsFromAvailability(availability, bookedSlots = []) {
  return [...new Set(availability.flatMap((window) => slotWindows[window] ?? []))].filter(
    (slot) => !bookedSlots.includes(slot),
  );
}

function nowLabel() {
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date());
}

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [stage, setStage] = useState("intro");
  const [currentUser, setCurrentUser] = useState(defaultProfile);
  const [people, setPeople] = useState(attendees);
  const [notifications, setNotifications] = useState(
    initialNotifications.map((notification) => ({ recipientId: "current-user", ...notification })),
  );
  const [conversations, setConversations] = useState(initialConversations);
  const [meetingRequests, setMeetingRequests] = useState([]);
  const [sharedContacts, setSharedContacts] = useState({ "alex-rivera": true });
  const [selectedAttendeeId, setSelectedAttendeeId] = useState("maya-chen");
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [contactTarget, setContactTarget] = useState(null);
  const [posts, setPosts] = useState(initialPosts);
  const [postLikes, setPostLikes] = useState(initialPostLikes);
  const [comments, setComments] = useState(initialComments);
  const [follows, setFollows] = useState(initialFollows);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [meetingPromptTarget, setMeetingPromptTarget] = useState(null);
  const [timeTarget, setTimeTarget] = useState(null);
  const [events, setEvents] = useState(conferenceEvents);
  const [authUser, setAuthUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const matches = useMemo(() => generateMatches(currentUser, people, 5), [currentUser, people]);
  const eventAttendees = useMemo(() => [currentUser, ...people], [currentUser, people]);
  const visibleNotifications = notifications.filter((notification) => notification.recipientId === "current-user");

  const applyAccountToUser = (account) => {
    setCurrentUser((user) => ({
      ...user,
      ...(account.profile ?? {}),
      id: "current-user",
      username: account.username,
      name: account.profile?.name || account.displayName || user.name,
      hasCompletedSurvey: account.hasCompletedSurvey,
    }));
    setStage(account.hasCompletedSurvey ? "matches" : "survey");
    setActiveTab(0);
  };

  useEffect(() => {
    ensureDemoAccounts().then(() => {
      const session = getSession();
      if (session) {
        setAuthUser(session);
        applyAccountToUser(session);
      }
      setAuthReady(true);
    });
  }, []);

  const handleLogin = async (credentials) => {
    const account = await login(credentials);
    setAuthUser(account);
    applyAccountToUser(account);
  };

  const handleCreateAccount = async (credentials) => {
    const account = await createAccount(credentials);
    setAuthUser(account);
    applyAccountToUser(account);
  };

  const submitSurvey = (profile) => {
    const bookedSlots = currentUser.bookedSlots ?? [];
    const nextProfile = {
      ...defaultProfile,
      ...currentUser,
      ...profile,
      id: "current-user",
      company: "Conference Attendee",
      availableSlots: slotsFromAvailability(profile.availability, bookedSlots),
      bookedSlots,
      hasCompletedSurvey: true,
    };
    setCurrentUser(nextProfile);
    if (authUser?.username) {
      const updatedAccount = saveAccountProfile(authUser.username, nextProfile);
      if (updatedAccount) setAuthUser(updatedAccount);
    }
    setStage("matches");
    setActiveTab(0);
  };

  const selectStage = (nextStage) => {
    setActiveTab(0);
    setStage(nextStage);
  };

  const addNotification = (notification) => {
    setNotifications((current) => [
      {
        id: `notif-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        timestamp: nowLabel(),
        read: false,
        ...notification,
      },
      ...current,
    ]);
  };

  const ensureConversation = (attendeeId) => {
    setConversations((current) => {
      if (current.some((conversation) => conversation.attendeeId === attendeeId)) return current;
      return [...current, { id: `conv-${attendeeId}`, attendeeId, messages: [] }];
    });
  };

  const appendMessage = (attendeeId, message) => {
    setConversations((current) => {
      const exists = current.some((conversation) => conversation.attendeeId === attendeeId);
      const next = exists ? current : [...current, { id: `conv-${attendeeId}`, attendeeId, messages: [] }];
      return next.map((conversation) =>
        conversation.attendeeId === attendeeId
          ? { ...conversation, messages: [...conversation.messages, message] }
          : conversation,
      );
    });
  };

  const submitMeetRequest = (match, message) => {
    const attendee = match.attendee;
    const request = {
      id: `request-${Date.now()}`,
      attendeeId: attendee.id,
      message,
      status: "sent",
      createdAt: nowLabel(),
    };
    setMeetingRequests((current) => [...current, request]);
    ensureConversation(attendee.id);
    appendMessage(attendee.id, {
      id: `msg-request-${Date.now()}`,
      senderId: currentUser.id,
      body: message,
      timestamp: nowLabel(),
      type: "text",
    });
    addNotification({
      recipientId: attendee.id,
      senderId: currentUser.id,
      senderName: currentUser.name,
      type: "meeting_interest",
      message: `${currentUser.name} wants to meet you.`,
    });
    addNotification({
      recipientId: "current-user",
      senderId: attendee.id,
      senderName: attendee.name,
      type: "meeting_sent",
      message: `Meeting request sent to ${attendee.name}.`,
    });
    setMeetingPromptTarget(attendee);
  };

  const sendMessage = (attendeeId, message) => {
    appendMessage(attendeeId, message);
  };

  const suggestMeeting = (attendee, slot) => {
    setSelectedAttendeeId(attendee.id);
    appendMessage(attendee.id, {
      id: `meeting-${Date.now()}`,
      senderId: currentUser.id,
      timestamp: nowLabel(),
      type: "meeting_request",
      slot,
      status: "pending",
    });
    addNotification({
      recipientId: attendee.id,
      senderId: currentUser.id,
      senderName: currentUser.name,
      type: "time_proposed",
      message: `${currentUser.name} suggested ${slot} for a meeting.`,
    });
    setCurrentUser((user) => ({
      ...user,
      pendingMeetingRequests: [...(user.pendingMeetingRequests ?? []), { attendeeId: attendee.id, slot }],
    }));
    setPeople((current) =>
      current.map((person) =>
        person.id === attendee.id
          ? {
              ...person,
              pendingMeetingRequests: [...(person.pendingMeetingRequests ?? []), { attendeeId: currentUser.id, slot }],
            }
          : person,
      ),
    );
  };

  const updateMeeting = (attendeeId, messageId, status, slot) => {
    const attendee = people.find((person) => person.id === attendeeId);
    setConversations((current) =>
      current.map((conversation) =>
        conversation.attendeeId === attendeeId
          ? {
              ...conversation,
              messages: conversation.messages.map((message) =>
                message.id === messageId
                  ? { ...message, status, slot: slot ?? message.slot }
                  : message,
              ),
            }
          : conversation,
      ),
    );

    if (status === "accepted" && slot) {
      setCurrentUser((user) => ({
        ...user,
        availableSlots: user.availableSlots.filter((time) => time !== slot),
        bookedSlots: [...new Set([...(user.bookedSlots ?? []), slot])],
      }));
      setPeople((current) =>
        current.map((person) =>
          person.id === attendeeId
            ? {
                ...person,
                availableSlots: person.availableSlots.filter((time) => time !== slot),
                bookedSlots: [...new Set([...(person.bookedSlots ?? []), slot])],
              }
            : person,
        ),
      );
    }

    addNotification({
      recipientId: "current-user",
      senderId: attendeeId,
      senderName: attendee?.name ?? "Attendee",
      type: `meeting_${status}`,
      message:
        status === "accepted"
          ? `${attendee?.name ?? "An attendee"} accepted ${slot}.`
          : status === "declined"
            ? `${attendee?.name ?? "An attendee"} declined the meeting request.`
            : `${attendee?.name ?? "An attendee"} proposed 3:30 PM instead.`,
    });
  };

  const shareContact = (attendee) => {
    setSharedContacts((current) => ({ ...current, [attendee.id]: true }));
    ensureConversation(attendee.id);
    appendMessage(attendee.id, {
      id: `contact-${Date.now()}`,
      senderId: currentUser.id,
      timestamp: nowLabel(),
      type: "text",
      body: `${currentUser.name} shared contact info: ${currentUser.contact.email}, ${currentUser.contact.linkedin}, ${currentUser.contact.github}.`,
    });
    addNotification({
      recipientId: attendee.id,
      senderId: currentUser.id,
      senderName: currentUser.name,
      type: "contact_shared",
      message: `${currentUser.name} shared contact info with you.`,
    });
    setContactTarget(null);
  };

  const openConversation = (attendee) => {
    ensureConversation(attendee.id);
    setSelectedAttendeeId(attendee.id);
    setSelectedProfile(null);
    selectStage("messages");
  };

  const toggleFollow = (attendee) => {
    setFollows((current) => {
      const exists = current.some(
        (follow) => follow.followerId === currentUser.id && follow.followeeId === attendee.id,
      );
      if (exists) {
        return current.filter(
          (follow) => !(follow.followerId === currentUser.id && follow.followeeId === attendee.id),
        );
      }
      addNotification({
        recipientId: attendee.id,
        senderId: currentUser.id,
        senderName: currentUser.name,
        type: "follow",
        message: `${currentUser.name} followed you.`,
      });
      return [...current, { followerId: currentUser.id, followeeId: attendee.id, createdAt: new Date().toISOString() }];
    });
  };

  const createPost = (post) => {
    setPosts((current) => [
      {
        id: `post-${Date.now()}`,
        authorId: currentUser.id,
        createdAt: new Date().toISOString(),
        ...post,
      },
      ...current,
    ]);
  };

  const togglePostLike = (postId) => {
    const post = posts.find((item) => item.id === postId);
    setPostLikes((current) => {
      const exists = current.some((like) => like.postId === postId && like.userId === currentUser.id);
      if (exists) return current.filter((like) => !(like.postId === postId && like.userId === currentUser.id));
      if (post && post.authorId !== currentUser.id) {
        addNotification({
          recipientId: post.authorId,
          senderId: currentUser.id,
          senderName: currentUser.name,
          type: "post_like",
          message: `${currentUser.name} liked your post.`,
        });
      }
      return [...current, { postId, userId: currentUser.id }];
    });
  };

  const addComment = (postId, body) => {
    const post = posts.find((item) => item.id === postId);
    setComments((current) => [
      ...current,
      {
        id: `comment-${Date.now()}`,
        postId,
        authorId: currentUser.id,
        body,
        createdAt: nowLabel(),
        likedBy: [],
      },
    ]);
    if (post && post.authorId !== currentUser.id) {
      addNotification({
        recipientId: post.authorId,
        senderId: currentUser.id,
        senderName: currentUser.name,
        type: "post_comment",
        message: `${currentUser.name} commented on your post.`,
      });
    }
  };

  const toggleCommentLike = (commentId) => {
    setComments((current) =>
      current.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              likedBy: comment.likedBy.includes(currentUser.id)
                ? comment.likedBy.filter((id) => id !== currentUser.id)
                : [...comment.likedBy, currentUser.id],
            }
          : comment,
      ),
    );
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === "post") {
      setPosts((current) =>
        current.filter((post) => post.id !== deleteTarget.item.id || post.authorId !== currentUser.id),
      );
      setPostLikes((current) => current.filter((like) => like.postId !== deleteTarget.item.id));
      setComments((current) => current.filter((comment) => comment.postId !== deleteTarget.item.id));
    }
    if (deleteTarget.type === "comment") {
      setComments((current) =>
        current.filter(
          (comment) => comment.id !== deleteTarget.item.id || comment.authorId !== currentUser.id,
        ),
      );
    }
    setDeleteTarget(null);
  };

  const toggleEventSignup = (event) => {
    const wasSignedUp = event.attendees.includes(currentUser.id);
    setEvents((current) =>
      current.map((item) => {
        if (item.id !== event.id) return item;
        return {
          ...item,
          attendees: wasSignedUp
            ? item.attendees.filter((id) => id !== currentUser.id)
            : [...item.attendees, currentUser.id],
        };
      }),
    );
    setPosts((current) => {
      const activityId = `activity-${currentUser.id}-${event.id}`;
      if (wasSignedUp) return current.filter((post) => post.id !== activityId);
      if (current.some((post) => post.id === activityId)) return current;
      return [
        {
          id: activityId,
          type: "event_signup",
          authorId: currentUser.id,
          eventId: event.id,
          title: `${currentUser.name} signed up for ${event.title}`,
          body: `${currentUser.name} signed up for "${event.title}" at ${event.startTime} in ${event.location}.`,
          imageUrl: "",
          createdAt: new Date().toISOString(),
        },
        ...current,
      ];
    });
  };

  if (!authReady) return null;
  if (!authUser) {
    return <AuthView onLogin={handleLogin} onCreateAccount={handleCreateAccount} />;
  }

  if (!currentUser.hasCompletedSurvey) {
    return (
      <main className="app-shell">
        <SurveyView initialProfile={currentUser} onSubmitProfile={submitSurvey} />
      </main>
    );
  }

  return (
    <main className="app-shell">
      <AppHeader
        activeTab={activeTab}
        stage={stage}
        notifications={visibleNotifications}
        currentUser={currentUser}
        onLogout={() => {
          logout();
          setAuthUser(null);
        }}
        onReadNotification={(id) =>
          setNotifications((current) =>
            current.map((notification) => (notification.id === id ? { ...notification, read: true } : notification)),
          )
        }
        onSelectTab={(tab) => setActiveTab(tab)}
        onSelectStage={selectStage}
        onOpenCurrentProfile={() => setSelectedProfile(currentUser)}
      />

      {activeTab === 0 && stage === "intro" && <IntroView onStart={() => setStage("survey")} />}
      {activeTab === 0 && stage === "about" && <AboutView />}
      {activeTab === 0 && stage === "survey" && (
        <SurveyView initialProfile={currentUser} onSubmitProfile={submitSurvey} />
      )}
      {activeTab === 0 && stage === "events" && (
        <EventsView
          events={events}
          attendees={eventAttendees}
          currentUser={currentUser}
          onToggleSignup={toggleEventSignup}
        />
      )}
      {activeTab === 0 && stage === "schedule" && (
        <ScheduleView
          currentUser={currentUser}
          attendees={people}
          events={events}
          conversations={conversations}
        />
      )}
      {activeTab === 0 && stage === "matches" && (
        <MatchResults
          currentUser={currentUser}
          matches={matches}
          meetingRequests={meetingRequests}
          follows={follows}
          onEditSurvey={() => setStage("survey")}
          onOpenProfile={setSelectedProfile}
          onMessage={openConversation}
          onToggleFollow={toggleFollow}
          onSubmitMeetRequest={submitMeetRequest}
        />
      )}
      {activeTab === 0 && stage === "feed" && (
        <FeedView
          currentUser={currentUser}
          attendees={people}
          matches={matches}
          posts={posts}
          likes={postLikes}
          comments={comments}
          events={events}
          follows={follows}
          onCreatePost={createPost}
          onLikePost={togglePostLike}
          onDeletePost={(post) => post.authorId === currentUser.id && setDeleteTarget({ type: "post", item: post })}
          onAddComment={addComment}
          onLikeComment={toggleCommentLike}
          onDeleteComment={(comment) =>
            comment.authorId === currentUser.id && setDeleteTarget({ type: "comment", item: comment })
          }
          onOpenProfile={setSelectedProfile}
          onToggleFollow={toggleFollow}
          onMessage={openConversation}
          onChangeAvatar={(avatarUrl) => setCurrentUser((user) => ({ ...user, avatarUrl }))}
        />
      )}
      {activeTab === 0 && stage === "messages" && (
        <MessagesView
          currentUser={currentUser}
          attendees={people}
          conversations={conversations}
          selectedAttendeeId={selectedAttendeeId}
          sharedContacts={sharedContacts}
          onSelectConversation={setSelectedAttendeeId}
          onSendMessage={sendMessage}
          onSuggestMeeting={suggestMeeting}
          onUpdateMeeting={updateMeeting}
          onShareContact={setContactTarget}
        />
      )}
      {activeTab === 1 && <OrganizerDashboard attendees={eventAttendees} />}

      <ProfileDialog
        attendee={selectedProfile}
        contactShared={Boolean(selectedProfile && (selectedProfile.id === currentUser.id || sharedContacts[selectedProfile.id]))}
        currentUserId={currentUser.id}
        posts={posts}
        comments={comments}
        likes={postLikes}
        events={events}
        conversations={conversations}
        onDeletePost={(post) => post.authorId === currentUser.id && setDeleteTarget({ type: "post", item: post })}
        onDeleteComment={(comment) => comment.authorId === currentUser.id && setDeleteTarget({ type: "comment", item: comment })}
        onToggleEventSignup={toggleEventSignup}
        onChangeAvatar={(avatarUrl) => {
          setCurrentUser((user) => ({ ...user, avatarUrl }));
          setSelectedProfile((profile) => profile?.id === currentUser.id ? { ...profile, avatarUrl } : profile);
        }}
        onViewPost={() => {
          setSelectedProfile(null);
          selectStage("feed");
        }}
        onViewEvent={() => {
          setSelectedProfile(null);
          selectStage("events");
        }}
        following={Boolean(
          selectedProfile &&
            follows.some((follow) => follow.followerId === currentUser.id && follow.followeeId === selectedProfile.id),
        )}
        onClose={() => setSelectedProfile(null)}
        onShareContact={(attendee) => setContactTarget(attendee)}
        onToggleFollow={toggleFollow}
        onMessage={openConversation}
      />

      {meetingPromptTarget && (
        <Dialog title="Request sent" onClose={() => setMeetingPromptTarget(null)} width={440} className="mobile-safe-dialog">
          <div className="dialog-content">
            <p>Your meeting request to {meetingPromptTarget.name} was sent.</p>
          </div>
          <DialogActionsBar>
            <Button onClick={() => setMeetingPromptTarget(null)}>Maybe later</Button>
            <Button
              themeColor="primary"
              onClick={() => {
                setTimeTarget(meetingPromptTarget);
                setMeetingPromptTarget(null);
              }}
            >
              Suggest a meeting time now
            </Button>
          </DialogActionsBar>
        </Dialog>
      )}

      <SuggestMeetingDialog
        currentUser={currentUser}
        attendee={timeTarget}
        events={events}
        conversations={conversations}
        onCancel={() => setTimeTarget(null)}
        onSend={(attendee, slot) => {
          suggestMeeting(attendee, slot);
          setTimeTarget(null);
        }}
      />

      {contactTarget && (
        <Dialog title={`Share contact with ${contactTarget.name}?`} onClose={() => setContactTarget(null)} width={440} className="mobile-safe-dialog">
          <div className="dialog-content">
            <p>
              MeetSignal will share your email, LinkedIn, GitHub, and website with {contactTarget.name} in this
              simulated conversation.
            </p>
          </div>
          <DialogActionsBar>
            <Button onClick={() => setContactTarget(null)}>Cancel</Button>
            <Button themeColor="primary" onClick={() => shareContact(contactTarget)}>
              Share Contact Info
            </Button>
          </DialogActionsBar>
        </Dialog>
      )}

      {deleteTarget && (
        <Dialog
          title={`Delete ${deleteTarget.type}?`}
          onClose={() => setDeleteTarget(null)}
          width={420}
          className="mobile-safe-dialog"
        >
          <div className="dialog-content">
            <p>This will remove your {deleteTarget.type} from the local demo state.</p>
          </div>
          <DialogActionsBar>
            <Button onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button themeColor="error" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogActionsBar>
        </Dialog>
      )}
    </main>
  );
}
