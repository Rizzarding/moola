

import React, { useState } from "react";
import ApplicationForm from "./components/ApplicationForm";
import ResultScreen from "./components/ResultScreen";

const globalStyles = `
  /* CSS Reset + Base Styles */
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* CSS Variables — Moola's design tokens (brand colors, fonts) */
  :root {
    --color-bg: #0a0f0d;           /* Very dark green-black background */
    --color-surface: #111a15;      /* Slightly lighter surface for cards */
    --color-border: #1e2d23;       /* Subtle borders */
    --color-accent: #b5f0c0;       /* Soft mint green — Moola's signature */
    --color-accent-dim: #4a8c5c;   /* Dimmer green for secondary elements */
    --color-text: #e8f5eb;         /* Off-white text with a green tint */
    --color-text-muted: #6b8f74;   /* Muted text for labels/hints */
    --color-error: #f87171;        /* Soft red for errors */
    --color-warning: #fbbf24;      /* Amber for manual review */
    --color-success: #b5f0c0;      /* Same as accent for success */

    --font-display: 'DM Serif Display', Georgia, serif;
    --font-body: 'DM Sans', system-ui, sans-serif;

    --radius: 12px;
    --radius-sm: 6px;
    --transition: 0.2s ease;
  }

  html, body {
    height: 100%;
    background-color: var(--color-bg);
    color: var(--color-text);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* Subtle dot-grid background texture */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: radial-gradient(circle, #1e2d2340 1px, transparent 1px);
    background-size: 28px 28px;
    pointer-events: none;
    z-index: 0;
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--color-bg); }
  ::-webkit-scrollbar-thumb { background: var(--color-border); border-radius: 3px; }

  /* Fade-in animation for page transitions */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .fade-up {
    animation: fadeUp 0.5s ease forwards;
  }
`;

// ================================================================
// App Component
// ================================================================
export default function App() {

  const [result, setResult] = useState(null);
  const [applicantName, setApplicantName] = useState("");

  // This function is called by ApplicationForm when Alloy responds.
  // It receives the outcome and name, then switches the view to ResultScreen.
  const handleResult = (outcome, firstName) => {
    setResult(outcome);
    setApplicantName(firstName);
  };

  // Reset back to the form (used by the "Try Again" button on ResultScreen)
  const handleReset = () => {
    setResult(null);
    setApplicantName("");
  };

  return (
    <>
      {/* Inject global CSS styles into the page */}
      <style>{globalStyles}</style>

      {/* 
        Conditional rendering: show different screens based on state.
        If result is null → show the form
        If result has a value → show the result screen
      */}
      {result === null ? (
        <ApplicationForm onResult={handleResult} />
      ) : (
        <ResultScreen
          outcome={result}
          firstName={applicantName}
          onReset={handleReset}
        />
      )}
    </>
  );
}
