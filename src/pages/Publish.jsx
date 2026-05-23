import { useNavigate } from "react-router-dom";

function Publish() {
  const navigate = useNavigate();

  return (
    <div>

      <h1>Publish Project</h1>

      <p>Set title, tags, and upload your game.</p>

      <br />

      <button>Publish</button>

      <br /><br />

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>

    </div>
  );
}

export default Publish;