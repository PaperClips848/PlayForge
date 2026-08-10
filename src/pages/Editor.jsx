import { useState, useRef, useEffect } from "react";

import TopBar from "../components/TopBar";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";

import Viewport from "../components/Viewport";

import EditorEngine from "../scripts/editor.js";

import "../styles/editor.css";

export default function Editor() {

  let canvasRef = useRef(null);

  useEffect(() => {
    if(!canvasRef.current) return;

    const engine = new EditorEngine(canvasRef.current);
    engine.start();

    return () => {
      engine.stop();
    };
  }, []);

  const [tabs] = useState([
    { id: "viewport", title: "Viewport", type: "viewport" },
    { id: "sprites", title: "Sprites", type: "pixel_editor" },
    { id: "main.js", title: "Main.js", type: "code_editor" },
    { id: "style.css", title: "Style.css", type: "code_editor" },
  ]);

  const [activeTab, setActiveTab] = useState("viewport");

  return (

    <div className="editor-layout">

      {/* ✅ TOPBAR (logo + tabs will go inside later) */}
      <TopBar mode="editor" tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* ✅ MAIN STRUCTURE */}
      <div className="editor-body">

        <LeftSidebar mode="editor" />

        {/* ✅ CENTER EDITOR */}
        <div className="editor-center">

          {/* ✅ TABS */}
          <div className="editor-tabs">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`editor-tab ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.title}
              </div>
            ))}
          </div>

          {/* ✅ VIEWPORT */}
          <div className="editor-viewport">
            <Viewport canvasRef={canvasRef} />
          </div>

          {/* ✅ CONSOLE */}
          <div className="editor-console">
            <div className="console-line">Console ready...</div>
          </div>

          {/* ✅ MINI FOOTER */}
          <div className="editor-footer">
            Ready | FPS: 60
          </div>

        </div>

        <RightSidebar mode="editor" />

      </div>

    </div>
  );
}