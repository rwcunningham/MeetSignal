export const initialNotifications = [
  {
    id: "notif-maya-meet",
    senderId: "maya-chen",
    senderName: "Maya Chen",
    type: "meeting_interest",
    message: "Maya Chen wants to meet you.",
    timestamp: "9:42 AM",
    read: false,
  },
  {
    id: "notif-jordan-accepted",
    senderId: "jordan-lee",
    senderName: "Jordan Lee",
    type: "meeting_accepted",
    message: "Jordan Lee accepted your meeting request.",
    timestamp: "10:08 AM",
    read: false,
  },
  {
    id: "notif-priya-time",
    senderId: "priya-shah",
    senderName: "Priya Shah",
    type: "time_proposed",
    message: "Priya Shah proposed a new meeting time.",
    timestamp: "10:24 AM",
    read: true,
  },
  {
    id: "notif-alex-contact",
    senderId: "alex-rivera",
    senderName: "Alex Rivera",
    type: "contact_shared",
    message: "Alex Rivera shared contact info with you.",
    timestamp: "11:03 AM",
    read: true,
  },
];

export const initialConversations = [
  {
    id: "conv-maya-chen",
    attendeeId: "maya-chen",
    messages: [
      {
        id: "msg-maya-1",
        senderId: "maya-chen",
        body: "I saw React and AI agents on your profile. Curious what you are building this week.",
        timestamp: "9:35 AM",
        type: "text",
      },
      {
        id: "msg-maya-2",
        senderId: "current-user",
        body: "Mostly experimenting with onboarding flows for developer tools. Your startup sounds very relevant.",
        timestamp: "9:38 AM",
        type: "text",
      },
    ],
  },
  {
    id: "conv-jordan-lee",
    attendeeId: "jordan-lee",
    messages: [
      {
        id: "msg-jordan-1",
        senderId: "jordan-lee",
        body: "Happy to talk through production React and cloud infrastructure patterns.",
        timestamp: "10:05 AM",
        type: "text",
      },
      {
        id: "meeting-jordan-1",
        senderId: "jordan-lee",
        timestamp: "10:07 AM",
        type: "meeting_request",
        slot: "2:00 PM",
        status: "pending",
      },
    ],
  },
  {
    id: "conv-priya-shah",
    attendeeId: "priya-shah",
    messages: [
      {
        id: "msg-priya-1",
        senderId: "priya-shah",
        body: "I can share what hiring teams are looking for in junior frontend portfolios.",
        timestamp: "10:18 AM",
        type: "text",
      },
    ],
  },
];
