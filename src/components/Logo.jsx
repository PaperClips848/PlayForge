import logo from "../assets/logo.svg";

export default function Logo() {
  return (
    <>
      <div className="logo-circle">
        <img src={logo} alt="PlayForge Logo" />
      </div>

      <div className="logo-text">
        <span className="logo-play">Play</span>
        <span className="logo-forge">Forge</span>
      </div>
    </>
  );
}