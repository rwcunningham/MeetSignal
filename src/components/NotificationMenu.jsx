import { useRef, useState } from "react";
import { Badge } from "@progress/kendo-react-indicators";
import { Button } from "@progress/kendo-react-buttons";
import { Popup } from "@progress/kendo-react-popup";
import { Card, CardBody } from "@progress/kendo-react-layout";
import { Bell } from "lucide-react";

export default function NotificationMenu({ notifications, onRead }) {
  const anchor = useRef(null);
  const [open, setOpen] = useState(false);
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  return (
    <div className="notification-wrap">
      <Button
        ref={anchor}
        fillMode="flat"
        className="icon-action"
        aria-label="Notifications"
        onClick={() => setOpen((current) => !current)}
      >
        <Bell size={20} />
        {unreadCount > 0 && <Badge themeColor="error" rounded="full" className="header-badge">{unreadCount}</Badge>}
      </Button>
      <Popup anchor={anchor.current?.element ?? anchor.current} show={open} popupClass="notification-popup">
        <Card>
          <CardBody>
            <div className="popup-heading">
              <strong>Notifications</strong>
              <span>{unreadCount} unread</span>
            </div>
            <div className="notification-list">
              {notifications.map((notification) => (
                <button
                  key={notification.id}
                  type="button"
                  className={`notification-item ${notification.read ? "" : "unread"}`}
                  onClick={() => onRead(notification.id)}
                >
                  <span>{notification.senderName}</span>
                  <strong>{notification.message}</strong>
                  <small>
                    {notification.type.replaceAll("_", " ")} · {notification.timestamp}
                  </small>
                </button>
              ))}
            </div>
          </CardBody>
        </Card>
      </Popup>
    </div>
  );
}
