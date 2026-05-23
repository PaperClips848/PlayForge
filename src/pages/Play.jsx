import { useNavigate, useParams } from "react-router-dom";

function Play() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div>

      <h1>Play Game</h1>
      <p>Game ID: {id}</p>

      <p>This is where the game will run.</p>

      <br />

      <button onClick={() => navigate("/browse")}>
        Back to Browse
      </button>

    </div>
  );
}

export default Play;