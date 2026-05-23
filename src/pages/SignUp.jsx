import { useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();

  return (
    <div>

      <h1>Sign Up</h1>

      <input placeholder="Email" />
      <br />
      <input type="password" placeholder="Password" />

      <br /><br />

      <button>Create Account</button>

      <br /><br />

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>

    </div>
  );
}

export default SignUp;