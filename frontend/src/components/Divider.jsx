import React from "react";

export default function Divider() {
  return (
    <div className="divider" role="presentation" aria-hidden="true">
      <span className="line" />
      <svg viewBox="0 0 42 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M1 10c6-8 12-8 20 0s14 8 20 0"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="6" cy="7" r="1.6" fill="currentColor" />
        <circle cx="36" cy="13" r="1.6" fill="currentColor" />
        <circle cx="21" cy="4" r="1.6" fill="currentColor" />
      </svg>
      <span className="line" />
    </div>
  );
}
