// ================================================================
// src/components/ResultScreen.js
// ================================================================

import React from "react";

const styles = `
  .result-wrapper {
    position: relative;
    z-index: 1;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .result-header {
    display: flex;
    align-items: center;
    padding: 24px 40px;
    border-bottom: 1px solid var(--color-border);
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo-mark {
    width: 36px;
    height: 36px;
    background: var(--color-accent);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: #0a0f0d;
    font-weight: 700;
  }

  .logo-text {
    font-family: var(--font-display);
    font-size: 22px;
    color: var(--color-text);
  }

  /* Centered result card */
  .result-main {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 60px 24px;
  }

  .result-card {
    max-width: 520px;
    width: 100%;
    text-align: center;
    animation: fadeUp 0.6s ease forwards;
  }

  /* The big icon at the top */
  .result-icon {
    width: 88px;
    height: 88px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40px;
    margin: 0 auto 32px;
  }

  .result-icon.approved {
    background: rgba(181, 240, 192, 0.12);
    border: 2px solid rgba(181, 240, 192, 0.3);
  }

  .result-icon.review {
    background: rgba(251, 191, 36, 0.12);
    border: 2px solid rgba(251, 191, 36, 0.3);
  }

  .result-icon.denied {
    background: rgba(248, 113, 113, 0.1);
    border: 2px solid rgba(248, 113, 113, 0.25);
  }

  .result-eyebrow {
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 500;
    margin-bottom: 12px;
  }

  .result-eyebrow.approved { color: var(--color-accent); }
  .result-eyebrow.review   { color: var(--color-warning); }
  .result-eyebrow.denied   { color: var(--color-error); }

  .result-headline {
    font-family: var(--font-display);
    font-size: clamp(28px, 5vw, 42px);
    line-height: 1.15;
    color: var(--color-text);
    margin-bottom: 16px;
  }

  .result-body {
    font-size: 15px;
    color: var(--color-text-muted);
    line-height: 1.7;
    max-width: 400px;
    margin: 0 auto 36px;
  }

  /* For approved: show some account perks */
  .perks-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    text-align: left;
    background: rgba(181, 240, 192, 0.05);
    border: 1px solid rgba(181, 240, 192, 0.15);
    border-radius: var(--radius);
    padding: 20px 24px;
    margin-bottom: 32px;
  }

  .perk-item {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    color: var(--color-text-muted);
  }

  .perk-dot {
    width: 6px;
    height: 6px;
    background: var(--color-accent);
    border-radius: 50%;
    flex-shrink: 0;
  }

  /* Buttons */
  .btn-primary {
    display: inline-block;
    padding: 13px 32px;
    background: var(--color-accent);
    color: #0a0f0d;
    border: none;
    border-radius: var(--radius-sm);
    font-family: var(--font-body);
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .btn-primary:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  .btn-secondary {
    display: inline-block;
    padding: 13px 32px;
    background: transparent;
    color: var(--color-text-muted);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    font-family: var(--font-body);
    font-size: 15px;
    cursor: pointer;
    transition: border-color 0.2s ease, color 0.2s ease;
    margin-top: 12px;
  }

  .btn-secondary:hover {
    border-color: var(--color-text-muted);
    color: var(--color-text);
  }

  .result-footer {
    text-align: center;
    padding: 20px;
    font-size: 11px;
    color: var(--color-text-muted);
    border-top: 1px solid var(--color-border);
    opacity: 0.5;
  }
`;

// ================================================================
// Outcome configuration
// Maps each Alloy outcome string to display content
// ================================================================
const OUTCOME_CONFIG = {
  Approved: {
    iconClass: "approved",
    icon: "✦",
    eyebrowClass: "approved",
    eyebrow: "Application Approved",
    headline: (name) => `Welcome to Moola, ${name}!`,
    body:
      "Your identity has been verified and your account is ready to go. " +
      "You'll receive a confirmation email shortly with your account details.",
    showPerks: true,
  },
  "Manual Review": {
    iconClass: "review",
    icon: "◎",
    eyebrowClass: "review",
    eyebrow: "Under Review",
    headline: () => "We're taking a closer look",
    body:
      "Thanks for submitting your application — we're in the middle of reviewing it and " +
      "will get back to you within 1–2 business days. Keep an eye on your inbox!",
    showPerks: false,
  },
  Deny: {
    iconClass: "denied",
    icon: "○",
    eyebrowClass: "denied",
    eyebrow: "Application Not Approved",
    headline: () => "We couldn't approve your application",
    body:
      "Unfortunately, we're unable to open an account for you at this time. " +
      "You may request a copy of your evaluation by contacting our support team.",
    showPerks: false,
  },
};

// ================================================================
// ResultScreen Component
// ================================================================
export default function ResultScreen({ outcome, firstName, onReset }) {
  // Look up the config for this outcome.
  // Fall back to "Deny" config if we get an unexpected value.
  const config = OUTCOME_CONFIG[outcome] || OUTCOME_CONFIG["Deny"];

  return (
    <>
      <style>{styles}</style>

      <div className="result-wrapper">
        {/* Header */}
        <header className="result-header">
          <div className="logo">
            <div className="logo-mark">M</div>
            <span className="logo-text">Moola</span>
          </div>
        </header>

        {/* Result card */}
        <main className="result-main">
          <div className="result-card">
            {/* Icon */}
            <div className={`result-icon ${config.iconClass}`}>
              {config.icon}
            </div>

            {/* Eyebrow label */}
            <p className={`result-eyebrow ${config.eyebrowClass}`}>
              {config.eyebrow}
            </p>

            {/* Main headline */}
            <h1 className="result-headline">
              {config.headline(firstName)}
            </h1>

            {/* Descriptive body copy */}
            <p className="result-body">{config.body}</p>

            {/* Approved-only: show account perks */}
            {config.showPerks && (
              <div className="perks-list">
                {[
                  "2% cash back on all eligible purchases",
                  "No monthly maintenance fees, ever",
                  "Access to 55,000+ fee-free ATMs nationwide",
                  "Real-time spending insights in the Moola app",
                ].map((perk) => (
                  <div className="perk-item" key={perk}>
                    <span className="perk-dot" />
                    {perk}
                  </div>
                ))}
              </div>
            )}

            {/* CTA buttons */}
            {outcome === "Approved" ? (
              <>
                <button className="btn-primary">Set Up Your Account →</button>
                <br />
                <button className="btn-secondary" onClick={onReset}>
                  Submit another application
                </button>
              </>
            ) : (
              <button className="btn-secondary" onClick={onReset}>
                ← Start a new application
              </button>
            )}
          </div>
        </main>

        <footer className="result-footer">
          © 2025 Moola Financial, Inc. — Member FDIC. All rights reserved.
        </footer>
      </div>
    </>
  );
}
