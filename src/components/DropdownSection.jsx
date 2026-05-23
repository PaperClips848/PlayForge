import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import "../styles/components/dropdownSection.css";



export default function DropdownSection({
  title,
  items,
  icon,
  active = false,
  onClick
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="dropdown-section">

      {/* HEADER */}
      <div
        className={`dropdown-header ${active ? "active" : ""}`}
        onClick={() => {
          onClick();
          setOpen(!open);
        }}
      >
        <div className="dropdown-left">
          {icon}
          <span>{title}</span>
        </div>

        <span className="dropdown-icon">
          {open ? <Minus size={12} /> : <Plus size={12} />}
        </span>
      </div>

      {/* ✅ SCROLLABLE ITEMS */}
      {open && (
        <div className="dropdown-items scrollable">
          {items.map((item, index) => (
            <div key={index} className="dropdown-item">
              {item}
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
