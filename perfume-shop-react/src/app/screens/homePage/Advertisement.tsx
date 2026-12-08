import React from "react";

const ADS_VIDEO = "/video/perfume.mp4";

export default function Advertisement() {
  return (
    <div className="ads-frame">
      <video
        className="ads-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={ADS_VIDEO} type="video/mp4" />
      </video>
    </div>
  );
}
