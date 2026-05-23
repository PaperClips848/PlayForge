import "../styles/components/iconButton.css";

export default function IconButton({ children, className = "", onClick }) {
  return (
    <div className={`icon-button ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}