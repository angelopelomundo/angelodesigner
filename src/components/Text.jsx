import React from "react";

export function Text({ text, className = "", divClassName = "" }) {
  return (
    <div className={`rounded-full shadow-lg p-4 bg-white ${divClassName}`}>
      <p className={`text-gray-800 ${className}`}>{text}</p>
    </div>
  );
}
