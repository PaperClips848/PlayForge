import { useNavigate } from "react-router-dom";

import { User } from "lucide-react";

import "../styles/components/dropdown.css";

const isLoggedIn = false;

export default function UserMenu() {
  const navigate = useNavigate();

  return (
    <div className="icon-button user user-wrapper">

      <User size={18} strokeWidth="2"/>

      <div className="user-dropdown">

        {isLoggedIn ? (
          <div className="dropdown-item">Logout</div>
        ) : (
          <>
            <div className="dropdown-item" onClick={() => navigate("/Login")}>
              Login
            </div>
            <div className="dropdown-item" onClick={() => navigate("/SignUp")}>
              Sign Up
            </div>
          </>
        )}

      </div>

    </div>
  );
}