import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>

      <h1>Dashboard</h1>

      <br />

      <button onClick={() => navigate("/editor")}>
        New Project
      </button>

      <br /><br />

      <button onClick={() => navigate("/publish")}>
        Publish Project
      </button>

      <br /><br />

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>

    </div>
  );
}

export default Dashboard;
``