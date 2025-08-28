import React from "react";

export const ImageGrid = ({ images }) => {
  return (
    <div className="grid grid-cols-5 gap-6 max-w-[1407px] w-full mb-12">
      {images.map((imgSrc, index) => (
        <div key={index} className="overflow-hidden rounded-lg shadow-lg">
          <img
            src={imgSrc}
            alt={`Snapshot ${index + 1}`}
            className="w-full h-auto object-cover"
          />
        </div>
      ))}
    </div>
  );
};
