import { useNavigate } from "react-router-dom";
import Logo from "./Logo";
import IconButton from "./IconButton";
import UserMenu from "./UserMenu";

import { Plus, SlidersHorizontal, Search  } from "lucide-react";

import "../styles/components/topbar.css";

export default function TopBar({ mode, tabs = [], activeTab, setActiveTab }) {
  const navigate = useNavigate();

  return (
    <header className={`topbar topbar-${mode}`}>

      {/* LEFT: LOGO */}
      <button className="topbar-left" onClick={() => navigate("/")}>
        <Logo />
      </button>
      
      <div className={`topbar-center topbar-center-${mode}`}>

        {mode === "editor" ? (

          <div className="topbar-tabs">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`topbar-tab ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.title}
              </div>
            ))}
          </div>

        ) : (

          /* ✅ normal search */
          <div className="search-wrapper">

              {/* ✅ ICON OUTSIDE */}
              <Search className="search-icon" size={18} strokeWidth={1.8} />

              {/* ✅ INPUT */}
              <input
                type="text"
                placeholder="Search games, assets, sounds..."
                className="search-input"
              />

            </div>

        )}

      </div>


      {/* RIGHT */}
      <div className="topbar-right">
            
        {/* ✅ Preferences (sliders icon) */}
        <IconButton className="preferences">
          <SlidersHorizontal size={18} />
        </IconButton>

        {/* ✅ Add (+) */}
        <IconButton className="add" onClick={() => navigate("/editor")}>
          <Plus size={25} strokeWidth={2.5} />
        </IconButton>

        <UserMenu />

      </div>

    </header>
  );
}