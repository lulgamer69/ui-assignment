"use client";

import { useEffect, useRef } from "react";

export default function SiteAction({ children, ...buttonProps }) {
  const feedbackTimer = useRef();

  useEffect(() => () => window.clearTimeout(feedbackTimer.current), []);

  function showFeedback(event) {
    const button = event.currentTarget;
    button.dataset.pressed = "";
    window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => delete button.dataset.pressed, 500);
  }

  return (
    <button {...buttonProps} type="button" onClick={showFeedback}>
      {children}
    </button>
  );
}
