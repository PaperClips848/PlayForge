import TopBar from "../components/TopBar";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import Footer from "../components/Footer";
import FriendsIcon from "../components/FriendsIcon";

import { Swords, Car, Target, Brain, Flame } from "lucide-react";

import Card from "../components/Card";

export default function Layout({ children }) {
  return (
    <div className="app">

      <div className="background" />

      <LeftSidebar />
      <RightSidebar />

      <TopBar />

      <main className="content">
        
        <div className="content-header">
            <div>
              <h1 className="welcome-title">
                Welcome to <span className="gradient-text">PlayForge</span>
              </h1>
              <p className="welcome-subtitle">
                Build, play, and share your own games
              </p>
            </div>

            {/* ✅ Friends icon */}
            <FriendsIcon hasMessages={true} hasOnline={true} />
          </div>



        <div className="card-container">

          {/* PLAY COLUMN */}
          <div className="card-column">
            <h2 className="section-title">Play</h2>

            <Card title="Action" style={{ background: "#2c1e1e" }} />
            <Card title="Puzzle" style={{ background: "#1e2c1e" }} />
            <Card title="Adventure" style={{ background: "#1e1f2c" }} />
          </div>

          {/* CREATE COLUMN */}
          <div className="card-column">
            <h2 className="section-title">Create</h2>

            <Card title="Game Editor" style={{ background: "#2c2a1e" }} />
            <Card title="Art Canvas" style={{ background: "#2c1e2a" }} />
            <Card title="Sound Studio" style={{ background: "#1e2c2c" }} />
          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}