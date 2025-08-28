import React from "react";
import mainVideo from "../assets/main-video.mp4";

export const VideoContainer = () => {
  return (
    <video
      className="w-full h-full object-cover rounded-3xl"
      src={mainVideo}
      autoPlay
      muted
      loop
      playsInline
      controls={false}
    />
  );
};
