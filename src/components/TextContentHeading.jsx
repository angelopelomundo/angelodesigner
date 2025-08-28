import React from "react";

export function TextContentHeading({ heading, subheading, align = "start", className = "" }) {
  return (
    <div
      className={`rounded-full shadow-lg p-6 bg-gray-100 flex flex-col ${
        align === "start" ? "items-start text-left" : "items-center text-center"
      } ${className}`}
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>{heading}</h2>
      <h3 className="text-lg font-medium text-gray-700" style={{ fontFamily: "'Lato', sans-serif" }}>{subheading}</h3>
    </div>
  );
}
