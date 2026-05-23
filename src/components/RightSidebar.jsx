import { useState } from "react";
import {
  Clock,
  Pin,
  Folder,
  Users,
  FileText,
  LayoutDashboard
} from "lucide-react";

import "../styles/components/rightSidebar.css";

export default function RightSidebar() {
  const [active, setActive] = useState("Pick Up Here");

  return (
    <div className="sidebar right">

      <div className="sidebar-content">

        {/* ✅ FORGE TITLE */}
        <div className="section-title">Forge</div>

        <div className="section-divider" />

        {/* ✅ DASHBOARD (PROMINENT BUTTON) */}
        <div
          className={`link-item primary ${active === "Dashboard" ? "active" : ""}`}
          onClick={() => setActive("Dashboard")}
        >
          <LayoutDashboard size={14} />
          <span>Dashboard</span>
        </div>

        <div className="section-divider" />

        {/* ✅ PICK UP HERE */}
        <div
          className={`section-header ${active === "Pick Up Here" ? "active" : ""}`}
          onClick={() => setActive("Pick Up Here")}
        >
          <Clock size={14} />
          <span>Pick Up Here</span>
        </div>

        {/* ✅ LAST PROJECT */}
        <div
          className={`link-item primary large ${active === "LastProject" ? "active" : ""}`}
          onClick={() => setActive("LastProject")}
        >
          <span>Galaxy Runner</span>
        </div>

        <div className="section-divider" />

        {/* ✅ RECENTS */}
        <div
          className={`section-header ${active === "Recents" ? "active" : ""}`}
          onClick={() => setActive("Recents")}
        >
          <Clock size={14} />
          <span>Recents</span>
        </div>

        <div className="section-items">
          <div className="project-item">Game1</div>
          <div className="project-item">myFirstGame</div>
          <div className="project-item">Johns_Game</div>
        </div>

        {/* ✅ PINNED */}
        <div
          className={`section-header ${active === "Pinned" ? "active" : ""}`}
          onClick={() => setActive("Pinned")}
        >
          <Pin size={14} />
          <span>Pinned</span>
        </div>

        <div className="section-items">
          <div className="project-item">BossGame</div>
          <div className="project-item">ArenaBuilder</div>
        </div>

        <div className="section-divider" />

        {/* ✅ OWNED */}
        <div
          className={`section-header ${active === "Owned" ? "active" : ""}`}
          onClick={() => setActive("Owned")}
        >
          <Folder size={14} />
          <span>Owned</span>
        </div>

        <div className="section-items">
          <div className="project-item">GameAlpha</div>
        </div>

        {/* ✅ MINE */}
        <div
          className={`section-header ${active === "Mine" ? "active" : ""}`}
          onClick={() => setActive("Mine")}
        >
          <FileText size={14} />
          <span>Mine</span>
        </div>

        <div className="section-items">
          <div className="project-item">MyProject</div>
        </div>

        {/* ✅ SHARED */}
        <div
          className={`section-header ${active === "Shared" ? "active" : ""}`}
          onClick={() => setActive("Shared")}
        >
          <Users size={14} />
          <span>Shared</span>
        </div>

        <div className="section-items">
          <div className="project-item">Johns_Game</div>
        </div>

      </div>

      {/* ✅ FOOTER */}
      <div className="sidebar-footer">
        <div className="sidebar-divider" />
        <span className="sidebar-version">Create Panel</span>
      </div>

    </div>
  );
}
