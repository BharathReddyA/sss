"use client";

import { useRef, useState } from "react";
import { IconPlus } from "./icons";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <FaqItem
          key={i}
          item={item}
          isOpen={open === i}
          onToggle={() => setOpen(open === i ? -1 : i)}
        />
      ))}
    </div>
  );
}

function FaqItem({ item, isOpen, onToggle }) {
  const ref = useRef(null);
  return (
    <div className={`faq-item ${isOpen ? "open" : ""}`}>
      <button
        className="faq-q"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span>{item.q}</span>
        <span className="faq-icon">
          <IconPlus width={22} height={22} />
        </span>
      </button>
      <div
        className="faq-a"
        ref={ref}
        style={{ maxHeight: isOpen ? `${ref.current?.scrollHeight || 300}px` : 0 }}
      >
        <div className="faq-a-inner">{item.a}</div>
      </div>
    </div>
  );
}
