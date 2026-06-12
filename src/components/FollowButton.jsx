import { Button } from "@progress/kendo-react-buttons";
import { UserCheck, UserPlus } from "lucide-react";

export default function FollowButton({ following, onToggle }) {
  return (
    <Button
      fillMode={following ? "solid" : "outline"}
      themeColor={following ? "primary" : "base"}
      onClick={onToggle}
    >
      {following ? <UserCheck size={16} /> : <UserPlus size={16} />}
      {following ? "Following" : "Follow"}
    </Button>
  );
}
