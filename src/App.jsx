import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Browse from "./pages/Browse";
import Play from "./pages/Play";
import Dashboard from "./pages/Dashboard";
import Publish from "./pages/Publish";
import Editor from "./pages/Editor";
import Test from "./pages/Test";

function App() {
  const [theme, setTheme] = useState("root"); // ✅ default theme

  return ( 
    <div className={`app ${theme}`}>  {/* ✅ IMPORTANT */}

      <Routes> 

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route path="/browse" element={<Browse />} />
        <Route path="/play/:id" element={<Play />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/publish" element={<Publish />} />

        <Route path="/editor" element={<Editor />} />
        <Route path="/test" element={<Test />} />

      </Routes>

    </div>
  );
}

export default App;