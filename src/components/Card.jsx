import "../styles/components/card.css";

export default function Card({ title, style, onClick }) {
  return (
    <div className="card" style={style} onClick={onClick}>
      <div className="card-title">{title}</div>
    </div>
  );
}