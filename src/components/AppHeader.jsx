import { Button } from "@progress/kendo-react-buttons";
import { Avatar } from "@progress/kendo-react-layout";
import { CalendarDays, Info, LogOut, Newspaper, MessageSquare, UserRound, Users } from "lucide-react";
import NotificationMenu from "./NotificationMenu";
import BrandLogo from "./BrandLogo";

export default function AppHeader({
  activeTab,
  stage,
  notifications,
  currentUser,
  onReadNotification,
  onSelectTab,
  onSelectStage,
  onOpenCurrentProfile,
  onLogout,
}) {
  return (
    <nav className="topbar">
      <button className="brand-button" type="button" onClick={() => onSelectStage("intro")}>
        <BrandLogo />
      </button>

      <div className="nav-cluster">
        <div className="attendee-organizer-toggle" role="group" aria-label="View mode">
          <Button
            fillMode={activeTab === 0 ? "solid" : "outline"}
            themeColor={activeTab === 0 ? "primary" : "base"}
            onClick={() => onSelectTab(0)}
          >
            Attendee
          </Button>
          <Button
            fillMode={activeTab === 1 ? "solid" : "outline"}
            themeColor={activeTab === 1 ? "primary" : "base"}
            onClick={() => onSelectTab(1)}
          >
            Organizer
          </Button>
        </div>
        <div className="quick-nav">
          <Button
            fillMode={activeTab === 0 && stage === "feed" ? "solid" : "outline"}
            themeColor={activeTab === 0 && stage === "feed" ? "primary" : "base"}
            onClick={() => onSelectStage("feed")}
          >
            <Newspaper size={16} /> Feed
          </Button>
          <Button
            fillMode={activeTab === 0 && stage === "events" ? "solid" : "outline"}
            themeColor={activeTab === 0 && stage === "events" ? "primary" : "base"}
            onClick={() => onSelectStage("events")}
          >
            <CalendarDays size={16} /> Events
          </Button>
          <Button
            fillMode={activeTab === 0 && stage === "schedule" ? "solid" : "outline"}
            themeColor={activeTab === 0 && stage === "schedule" ? "primary" : "base"}
            onClick={() => onSelectStage("schedule")}
          >
            <CalendarDays size={16} /> Schedule
          </Button>
          <Button
            fillMode={activeTab === 0 && stage === "matches" ? "solid" : "outline"}
            themeColor={activeTab === 0 && stage === "matches" ? "primary" : "base"}
            onClick={() => onSelectStage("matches")}
          >
            <Users size={16} /> Matches
          </Button>
          <Button
            fillMode={activeTab === 0 && stage === "messages" ? "solid" : "outline"}
            themeColor={activeTab === 0 && stage === "messages" ? "primary" : "base"}
            onClick={() => onSelectStage("messages")}
          >
            <MessageSquare size={16} /> Messages
          </Button>
          <Button fillMode="outline" onClick={onOpenCurrentProfile}>
            <UserRound size={16} /> Profile
          </Button>
          <Button
            fillMode={activeTab === 0 && stage === "about" ? "solid" : "outline"}
            themeColor={activeTab === 0 && stage === "about" ? "primary" : "base"}
            onClick={() => onSelectStage("about")}
          >
            <Info size={16} /> About
          </Button>
        </div>
        <NotificationMenu notifications={notifications} onRead={onReadNotification} />
        <button className="current-avatar-button" type="button" onClick={onOpenCurrentProfile}>
          <Avatar type="image">
            <img src={currentUser.avatarUrl} alt="" />
          </Avatar>
        </button>
        <Button fillMode="flat" onClick={onLogout}>
          <LogOut size={16} /> Logout
        </Button>
      </div>
    </nav>
  );
}
