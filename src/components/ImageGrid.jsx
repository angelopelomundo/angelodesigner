import React from "react";

export const ImageGrid = ({ images }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: '40px',
      maxWidth: '1200px',
      width: '100%',
      marginBottom: '48px',
    }}>
      {images.map((imgSrc, index) => (
        <div key={index} style={{
          width: '213px',
          height: '457px',
          borderRadius: '24px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          overflow: 'hidden',
          justifySelf: 'center',
        }}>
          <img
            src={imgSrc}
            alt={`Snapshot ${index + 1}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      ))}
    </div>
  );
};
