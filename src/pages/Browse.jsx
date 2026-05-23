import { useNavigate } from "react-router-dom";

function Browse() {
  const navigate = useNavigate();

  return (
    <div>

      <h1>Browse Games</h1>

      <br />

      <button onClick={() => navigate("/play/1")}>
        Example Game 1
      </button>

      <br /><br />

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>

    </div>
  );
}

export default Browse;