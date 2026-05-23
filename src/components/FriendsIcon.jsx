import { Users } from "lucide-react";
import "../styles/components/friendsIcon.css";

export default function FriendsIcon({ hasMessages, hasOnline }) {
  return (
    <div className={`friends-icon-wrapper ${hasOnline ? "online" : ""}`}>

      {/* Main icon */}
      <div className="friends-icon">
        <Users size={20} strokeWidth={1.8} />
      </div>

      {/* Red notification dot */}
      {hasMessages && <div className="notification-dot" />}

    </div>
  );
}