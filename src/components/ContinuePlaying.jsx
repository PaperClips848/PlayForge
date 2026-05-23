import { Gamepad2 } from "lucide-react";

import "../styles/components/continuePlaying.css";

export default function ContinuePlaying({ gameName }) {
  return (
    <div className="continue-playing">

      <div className="continue-button">

        {/* BIG LABEL */}
        <div className="continue-title">
          Continue Playing
        </div>

        {/* GAME ROW */}
        <div className="continue-row">
          <Gamepad2 size={14} strokeWidth={1.8} />
          <span>{gameName}</span>
        </div>

      </div>

    </div>
  );
}