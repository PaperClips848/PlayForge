import { useNavigate } from "react-router-dom";

function Test() {
  const navigate = useNavigate();

  return (
    <div>

      <h1>Game Test</h1>

      <p>This will run the full game preview.</p>

      <br />

      <button onClick={() => navigate("/editor")}>
        Back to Editor
      </button>

    </div>
  );
}

export default Test;
