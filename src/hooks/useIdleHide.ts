"use client";

import { useState, useEffect, useCallback, useRef } from "react";

export function useIdleHide(timeout = 3000) {
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimer = useCallback(() => {
    setVisible(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(false), timeout);
  }, [timeout]);

  const show = useCallback(() => {
    setVisible(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(false), timeout);
  }, [timeout]);

  useEffect(() => {
    const events = ["mousemove", "mousedown", "touchstart", "keydown"];
    events.forEach((event) => document.addEventListener(event, resetTimer));

    // Start the timer
    timerRef.current = setTimeout(() => setVisible(false), timeout);

    return () => {
      events.forEach((event) =>
        document.removeEventListener(event, resetTimer)
      );
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [resetTimer, timeout]);

  return { visible, show };
}
