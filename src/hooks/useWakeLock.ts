"use client";

import { useEffect, useRef } from "react";

export function useWakeLock() {
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    let released = false;

    async function requestWakeLock() {
      // Try native Wake Lock API first
      if ("wakeLock" in navigator) {
        try {
          wakeLockRef.current = await navigator.wakeLock.request("screen");
          wakeLockRef.current.addEventListener("release", () => {
            if (!released) requestWakeLock();
          });
          return;
        } catch {
          // Fall through to video fallback
        }
      }

      // Video fallback for older browsers
      const video = document.createElement("video");
      video.setAttribute("playsinline", "");
      video.setAttribute("muted", "");
      video.setAttribute("loop", "");
      video.style.position = "fixed";
      video.style.top = "-1px";
      video.style.left = "-1px";
      video.style.width = "1px";
      video.style.height = "1px";
      video.style.opacity = "0.01";

      // Tiny MP4 that's just a single transparent frame
      video.src =
        "data:video/mp4;base64,AAAAHGZ0eXBpc29tAAACAGlzb21pc28ybXA0MQAABCZtb292AAAAbG12aGQAAAAA0J3Y3dCd2N0AAAABAAAAAQAAAAEAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAADIH0cmFrAAAAXHRraGQAAAAH0J3Y3dCd2N0AAAABAAAAAAAABAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAEAAAAAA4AAAAOAAAAACRlZHRzAAAAHGVsc3QAAAAAAAAAAQAAAQAAAAAAAAEAAAAAAZptZGlhAAAAIG1kaGQAAAAA0J3Y3dCd2N0AAAAAAAAAAQAAAAAAVSAAAAAAAVZZG1oZAAAAAAAAAAAAAAAAP//AAABAG1pbmYAAAAUdm1oZAAAAAAAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAMBzdGJsAAAAlHN0c2QAAAAAAAAAAQAAAIRhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAA4ADgBIAAAASAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGP//AAAAMGF2Y0MBTUAo/+EAGGdNQCjrx44QAAADABAAAAMDIPA8UKZQAAAGMGFU/8DoAAAAAAATY29scm5jbHgAAQAOAA4ABAAABGF2Y0MBMABB/+EAF2dNQEExs8CQAAADABAAAAMDIPA8WLZgAAAAFnN0dHMAAAAAAAAAAQAAAAEAAAABAAAAFHN0c3MAAAAAAAAAAQAAAAEAAAAcc3RzYwAAAAAAAAABAAAAAQAAAAEAAAABAAAAFHN0c3oAAAAAAAAEJgAAAAEAAAAUc3RjbwAAAAAAAAABAAAAMAAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNjEuMS4xMDA=";
      document.body.appendChild(video);
      video.play().catch(() => {});
      videoRef.current = video;
    }

    requestWakeLock();

    // Re-acquire on visibility change
    const handleVisibility = () => {
      if (document.visibilityState === "visible" && !released) {
        requestWakeLock();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      released = true;
      document.removeEventListener("visibilitychange", handleVisibility);
      wakeLockRef.current?.release().catch(() => {});
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.remove();
      }
    };
  }, []);
}
