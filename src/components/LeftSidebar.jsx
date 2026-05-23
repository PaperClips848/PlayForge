import { useState } from "react";
import "../styles/components/sidebar.css";

import {
  Star,
  Clock,
  TrendingUp,
  Users,
  BarChart2,
  ExternalLink
} from "lucide-react";

import ContinuePlaying from "../components/ContinuePlaying";
import DropdownSection from "../components/DropdownSection";

export default function LeftSidebar({ mode }) {
  const [active, setActive] = useState("Favorites");

  return (
    <div className="sidebar left">

      <div className="sidebar-content">

        {mode === "editor" ? (
          <>
            <div className="section-title">Tools</div>

            <div className="sidebar-item">Select</div>
            <div className="sidebar-item">Move</div>
            <div className="sidebar-item">Draw</div>
            <div className="sidebar-item">Erase</div>

            <div className="section-divider" />

            <div className="section-title">Assets</div>

            <div className="sidebar-item">Sprites</div>
            <div className="sidebar-item">UI</div>
            <div className="sidebar-item">Sounds</div>
          </>
        ) : (
          <>
            <div className="section-title">Play</div>
            <div className="section-divider" />

            <ContinuePlaying gameName="Galaxy Runner" />

            <DropdownSection
              title="Favorites"
              icon={<Star size={14} />}
              items={["Game 1", "Game 2", "Game 3", "Game 1", "Game 2", "Game 3"]}
              active={active === "Favorites"}
              onClick={() => setActive("Favorites")}
            />

            <DropdownSection
              title="Recents"
              icon={<Clock size={14} />}
              items={["Game A", "Game B"]}
              active={active === "Recents"}
              onClick={() => setActive("Recents")}
            />

            <DropdownSection
              title="Recommended"
              icon={<TrendingUp size={14} />}
              items={["Game X", "Game Y"]}
              active={active === "Recommended"}
              onClick={() => setActive("Recommended")}
            />

            <DropdownSection
              title="Favorite Creators"
              icon={<Users size={14} />}
              items={["Creator 1"]}
              active={active === "Creators"}
              onClick={() => setActive("Creators")}
            />

            {/* ✅ STATS BUTTON */}
            <div
              className={`dropdown-header stats-button ${active === "Stats" ? "active" : ""}`}
              onClick={() => setActive("Stats")}
            >
              <div className="dropdown-left">
                <BarChart2 size={14} />
                <span>My Stats</span>
              </div>

              <ExternalLink size={12} />
            </div>
          </>
        )}

      </div>

      {/* ✅ Footer ALWAYS visible (not inside conditional) */}
      {mode !== "editor" && (
        <div className="sidebar-footer">
          <div className="sidebar-divider" />
          <span className="sidebar-version">
            Version 1.0.0
          </span>
        </div>
      )}

    </div>
  );
}