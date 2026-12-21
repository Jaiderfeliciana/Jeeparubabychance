"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { asset } from "@/lib/asset";
import { pauseSmoothScroll, resumeSmoothScroll } from "@/lib/smoothScroll";

export function VideoSection() {
  const [expanded, setExpanded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    pauseSmoothScroll();
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      resumeSmoothScroll();
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [expanded]);

  function expand() {
    setExpanded(true);
    videoRef.current?.play().catch(() => {});
  }

  return (
    <section id="video" className="video">
      <div className="video-inner">
        <div className="video-heading">
          <h2>
            See Aruba From a <span className="script">Jeep</span>
          </h2>
          <p>Press play and turn the sound up.</p>
        </div>
        <div className={expanded ? "video-wrap expanded" : "video-wrap"}>
          {expanded && (
            <button className="video-close" type="button" onClick={() => setExpanded(false)} aria-label="Close full screen">
              <Icon name="close" strokeWidth={2.75} />
            </button>
          )}
          <div className="video-frame" data-rise>
            {!expanded && (
              <button className="video-expand" type="button" onClick={expand} aria-label="Expand video" title="Expand video">
                <Icon name="expand" size={22} strokeWidth={2.5} />
              </button>
            )}
            <video
              ref={videoRef}
              src={asset("/assets/jeep-by-chance-video.mp4")}
              controls
              controlsList="nodownload"
              disablePictureInPicture
              playsInline
              preload="metadata"
            />
          </div>
          {!expanded && (
            <button className="btn video-full" type="button" onClick={expand} aria-label="Expand video to full screen">
              <Icon name="maximize" size={20} strokeWidth={2.5} />
              Watch Full Screen
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
